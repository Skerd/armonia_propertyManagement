import {describe, expect, it} from "vitest";
import {allocatePlanInterest} from "../paymentPlanInterest";

const plan = (rows: {dueDate: string; amount: number}[], financedPrincipal = 1000, annualRatePercent = 5) =>
    allocatePlanInterest({
        financedPrincipal,
        annualRatePercent,
        planStartDate: "2027-01-01",
        planEndDate: rows[rows.length - 1].dueDate,
        rows: rows.map((row, i) => ({installmentNumber: i + 1, ...row})),
    });

describe("allocatePlanInterest (D35)", () => {
    it("charges simple interest once and splits it so the parts add up exactly", () => {
        // 1000.00 at 5 % for 365 days = 50.00, over 3 segments of 120 / 120 / 125 days
        const result = plan([{dueDate: "2027-05-01", amount: 350}, {dueDate: "2027-08-29", amount: 350}, {dueDate: "2028-01-01", amount: 350}]);
        expect(result.ok).toBe(true);
        if (!result.ok) return;
        expect(result.totalContractInterest).toBe(50);
        const interest = result.installments.map((row) => row.interestAmount);
        const principal = result.installments.map((row) => row.principalAmount);
        expect(interest).toEqual([16.44, 16.44, 17.12]);
        expect(principal).toEqual([333.56, 333.56, 332.88]);
        expect(principal.reduce((sum, part) => Math.round((sum + part) * 100) / 100, 0)).toBe(1000);
    });

    it("never takes more principal than is still owed", () => {
        const result = plan([{dueDate: "2027-07-01", amount: 900}, {dueDate: "2028-01-01", amount: 900}], 1000, 0);
        expect(result.ok && result.installments.map((row) => [row.principalAmount, row.interestAmount])).toEqual([[900, 0], [100, 800]]);
    });

    it("returns rows in due-date order with their input position", () => {
        const result = allocatePlanInterest({
            financedPrincipal: 200, annualRatePercent: 0, planStartDate: "2027-01-01", planEndDate: "2027-03-01",
            rows: [{installmentNumber: 2, dueDate: "2027-03-01", amount: 100}, {installmentNumber: 1, dueDate: "2027-02-01", amount: 100}],
        });
        expect(result.ok && result.installments.map((row) => [row.installmentNumber, row.index])).toEqual([[1, 1], [2, 0]]);
    });

    it("refuses schedules that do not fit the plan, and installments below their interest", () => {
        expect(plan([{dueDate: "2027-06-01", amount: 0}])).toEqual({ok: false, code: "invalid_schedule"});
        expect(allocatePlanInterest({financedPrincipal: 100, annualRatePercent: 5, planStartDate: "2027-01-01", planEndDate: "2027-12-31", rows: [{installmentNumber: 1, dueDate: "2027-06-01", amount: 100}]}))
            .toEqual({ok: false, code: "invalid_schedule"});
        expect(plan([{dueDate: "2028-01-01", amount: 10}], 100000, 20)).toEqual({ok: false, code: "installment_too_small"});
    });
    it("counts whole calendar days on local YYYY-MM-DD days, across DST and month ends (D115)", () => {
        // Europe/Zurich springs forward on 2026-03-29: a 23-hour day must still count as one day.
        const dst = allocatePlanInterest({
            financedPrincipal: 600, annualRatePercent: 0, planStartDate: "2026-03-01", planEndDate: "2026-04-30",
            rows: [{installmentNumber: 1, dueDate: "2026-03-31", amount: 300}, {installmentNumber: 2, dueDate: "2026-04-30", amount: 300}],
        });
        expect(dst.ok && dst.planDays).toBe(60);
        // Jan 31 → Feb 28 → Mar 31: month ends keep their own day, no rollover into the next month.
        const monthEnds = allocatePlanInterest({
            financedPrincipal: 200, annualRatePercent: 0, planStartDate: "2027-01-31", planEndDate: "2027-03-31",
            rows: [{installmentNumber: 1, dueDate: "2027-02-28", amount: 100}, {installmentNumber: 2, dueDate: "2027-03-31", amount: 100}],
        });
        expect(monthEnds.ok && monthEnds.installments.map((row) => row.dueDate)).toEqual(["2027-02-28", "2027-03-31"]);
        expect(monthEnds.ok && monthEnds.planDays).toBe(59);
    });
});
