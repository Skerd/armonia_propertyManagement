import type {PaymentsHubKind, PaymentsHubStatus} from "./paymentsHub.constants";
import type {RevenueByCurrency} from "../dashboard/dashboard.form.response.type";
import type {CurrencySimple} from "../../../../../core/dto/currency.dto";
import type {ProjectSimple} from "../../../../dto/project.dto";
import type {UnitSimple} from "../../../../dto/unit.dto";

/**
 * One money movement: a payment-plan installment or down payment (flattened out of its plan), a cash sale, or a paid
 * reservation deposit. The panel opens the plan, the sale or the reservation the row names.
 */
export type PaymentsHubRow = {
    /**
     * Stable row key: `${planId}:${kind}:${installmentNumber ?? 0}` for plan rows (installments have no _id of their
     * own), `sale:${saleId}` for a cash sale, `reservation:${reservationId}` for a deposit.
     */
    _id: string;
    kind: PaymentsHubKind;
    /** Derived from the dates, not read from the stored installment status. */
    status: PaymentsHubStatus;
    /** Set on installment and down-payment rows only. */
    planId?: string;
    planCode?: string;
    saleId?: string;
    saleCode?: string;
    /** Set on reservation-deposit rows only. */
    reservationId?: string;
    reservationCode?: string;
    installmentNumber?: number;
    dueDate?: string;
    paidDate?: string;
    amount?: number;
    paidAmount?: number;
    remaining?: number;
    lateFeeAmount?: number;
    daysOverdue?: number;
    currency?: CurrencySimple;
    /** The buyer, or the reservation's client. `companyName` is set instead of name/surname for company buyers. */
    client?: {_id?: string; name?: string; surname?: string; companyName?: string};
    unit?: UnitSimple;
    project?: ProjectSimple;
};

/** Totals for one grouping period, in one currency. */
export type PaymentsHubPeriodRow = {
    /** Start of the period, ISO, UTC. Also the row key. */
    periodStart: string;
    /** Last instant of the period, ISO, UTC. */
    periodEnd: string;
    count: number;
    expectedAmount: RevenueByCurrency[];
    paidAmount: RevenueByCurrency[];
    outstandingAmount: RevenueByCurrency[];
};
