import {allocateMinor, minorToNumber, prorateMinor, toMinor} from "../../core/helpers/money";

/**
 * Contract interest of a payment plan, split over its installments (D35). One implementation for the server,
 * which stores the split, and the sale form's live preview, so the two can never differ by a cent.
 *
 * Interest is simple, on the financed principal, for the plan's days: principal × rate % × days ÷ 365, rounded
 * once. It is shared out over the installments by the days each one covers (from the plan start or the previous
 * due date), with parts that add up to it exactly. Each installment pays its interest first; the rest is
 * principal. A schedule that leaves principal unpaid, or asks an installment for more than is still owed, is refused
 * (D121): the excess is never booked as interest. Amounts are exact at the sale currency's `decimals` (default 2).
 */

export type PlanInstallmentInput = {
    installmentNumber: number;
    /** yyyy-MM-dd */
    dueDate: string;
    amount: number;
    notes?: string;
};

export type PlanInstallmentSplit = PlanInstallmentInput & {
    principalAmount: number;
    interestAmount: number;
    /** The row's position in the input, which may be in another order than the due dates. */
    index: number;
};

export type PlanScheduleErrorCode = "invalid_schedule" | "installment_too_small" | "installment_exceeds_owed" | "principal_residual";

export type PlanInterestResult =
    | {ok: true; totalContractInterest: number; planDays: number; installments: PlanInstallmentSplit[]}
    | {ok: false; code: PlanScheduleErrorCode};

const DAY_MS = 86400000;

function dayUtcMs(isoDate: string): number {
    const parts = isoDate.trim().split("-").map((part) => Number.parseInt(part, 10));
    if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) return Number.NaN;
    const [year, month, day] = parts;
    return Date.UTC(year, month - 1, day);
}

function daysBetweenUtc(fromIso: string, toIso: string): number {
    return Math.round((dayUtcMs(toIso) - dayUtcMs(fromIso)) / DAY_MS);
}

/** Splits the plan's interest over its installments, returned in due-date order (each with its input `index`). */
export function allocatePlanInterest(params: {
    financedPrincipal: number;
    annualRatePercent: number;
    planStartDate: string;
    planEndDate: string;
    rows: PlanInstallmentInput[];
    /** The sale currency's decimal places. */
    decimals?: number;
}): PlanInterestResult {
    const invalid = {ok: false, code: "invalid_schedule"} as const;
    const {decimals} = params;
    if (!Number.isFinite(params.financedPrincipal)) return invalid;
    const principal = toMinor(params.financedPrincipal, decimals);
    if (principal < 0n || !params.planStartDate?.trim() || !params.planEndDate?.trim() || params.rows.length === 0) return invalid;

    const planStart = params.planStartDate.trim();
    const planEnd = params.planEndDate.trim();
    const planDays = daysBetweenUtc(planStart, planEnd);
    if (Number.isNaN(planDays) || planDays <= 0) return invalid;

    const rows = params.rows
        .map((row, index) => ({...row, dueDate: row.dueDate.trim(), index}))
        .sort((a, b) => dayUtcMs(a.dueDate) - dayUtcMs(b.dueDate) || a.installmentNumber - b.installmentNumber);
    const amounts: bigint[] = [];
    const segmentDays: number[] = [];
    let previous = planStart;
    for (const row of rows) {
        const due = dayUtcMs(row.dueDate);
        if (Number.isNaN(due) || due < dayUtcMs(planStart) || due > dayUtcMs(planEnd)) return invalid;
        // Due dates strictly increase; the first may fall on the plan start.
        if (segmentDays.length > 0 && due <= dayUtcMs(previous)) return invalid;
        if (!Number.isFinite(row.amount)) return invalid;
        const amount = toMinor(row.amount, decimals);
        if (amount <= 0n) return invalid;
        amounts.push(amount);
        segmentDays.push(daysBetweenUtc(previous, row.dueDate));
        previous = row.dueDate;
    }
    if (daysBetweenUtc(planStart, previous) !== planDays) return invalid;

    const rate = Number.isFinite(params.annualRatePercent) ? params.annualRatePercent : 0;
    const totalInterest = rate <= 0 || principal <= 0n ? 0n : prorateMinor(principal, [rate, planDays], 36500);
    const interestParts = totalInterest > 0n ? allocateMinor(totalInterest, segmentDays) : rows.map(() => 0n);

    let remaining = principal;
    const installments: PlanInstallmentSplit[] = [];
    for (let i = 0; i < rows.length; i++) {
        const rawPrincipal = amounts[i] - interestParts[i];
        if (rawPrincipal < 0n) return {ok: false, code: "installment_too_small"};
        if (rawPrincipal > remaining) return {ok: false, code: "installment_exceeds_owed"};
        const principalPart = rawPrincipal;
        remaining -= principalPart;
        installments.push({
            installmentNumber: rows[i].installmentNumber,
            dueDate: rows[i].dueDate,
            amount: minorToNumber(amounts[i], decimals),
            notes: rows[i].notes,
            principalAmount: minorToNumber(principalPart, decimals),
            interestAmount: minorToNumber(amounts[i] - principalPart, decimals),
            index: rows[i].index,
        });
    }
    if (remaining > 0n) return {ok: false, code: "principal_residual"};
    return {ok: true, totalContractInterest: minorToNumber(totalInterest, decimals), planDays, installments};
}
