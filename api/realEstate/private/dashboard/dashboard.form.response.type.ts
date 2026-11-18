/**
 * Dashboard API response shape.
 */

import type {CurrencySimple} from "../../../../../core/dto/currency.dto";

/** An amount in one currency. Money is summed per currency, never across currencies (GLB-08). */
export type RevenueByCurrency = {
    currencyId: string;
    currencyName?: string;
    currencySymbol?: string;
    /** Where the currency's amounts are rounded (D90), for display; absent when the source did not read it (2 is assumed). */
    currencyDecimalPlaces?: number;
    value: number;
};

export type UnitsByStatus = {
    available: number;
    unavailable: number;
    reserved: number;
    sold: number;
    leased: number;
};

export type PaymentPlansSummary = {
    byStatus: { active: number; completed: number; defaulted: number; cancelled: number };
    /** What active plans still owe (their stored remaining balance), per sale currency. */
    totalOutstanding: RevenueByCurrency[];
    overdueInstallmentsCount: number;
};

export type InspectionsSummary = {
    byStatus: Record<string, number>;
    followUpRequiredCount: number;
};

export type ModificationRequestsSummary = {
    byStatus: Record<string, number>;
}

export type SalesByPaymentType = {
    cash: number;
    payment_plan: number;
};

export type RentalsSummary = {
    collectedAmount: RevenueByCurrency[];
    outstandingAmount: RevenueByCurrency[];
    overdueAmount: RevenueByCurrency[];
    overdueCount: number;
    activeLeases: number;
};

export type DashboardSummary = {
    /** Sale prices of the period's sales, per sale currency (what was sold, not what was paid). */
    totalRevenue: RevenueByCurrency[];
    /**
     * Money received in the period, per currency: cash sales on their sale day, payment-plan down payments and
     * installment payments on the day they were paid, and paid deposits of active reservations on their reservation
     * day. Empty unless the caller reads sales, payment plans and reservations. Rent is `rentals.collectedAmount`.
     */
    collected: RevenueByCurrency[];
    totalSales: number;
    totalUnits: number;
    totalProjects: number;
    totalEdifices: number;
    totalFloors: number;
    unitsByStatus: UnitsByStatus;
    activeReservations: number;
    paymentPlans: PaymentPlansSummary;
    inspections: InspectionsSummary;
    modificationRequests: ModificationRequestsSummary;
    /** Average sale price for the period, per currency (that currency's revenue / its number of sales) */
    averageSalePrice: RevenueByCurrency[];
    /** Sum of unit prices for available + reserved units (listing value), per price currency */
    inventoryValue: RevenueByCurrency[];
    /** Sales count by payment type for the period */
    salesByPaymentType: SalesByPaymentType;
    /** Sold units / total units * 100 */
    occupancyRatePercent: number;
    /** Total number of inspections */
    totalInspections: number;
    /** Modification requests not completed/rejected/cancelled */
    openModificationRequests: number;
    /** Active reservations with expirationDate in next 7 days */
    expiringReservationsCount: number;
    /** Sum of depositAmount for active reservations, per deposit currency */
    totalReservationDeposits: RevenueByCurrency[];
    /** Payment plans with status completed */
    paymentPlansCompleted: number;
    /** Payment plans with status defaulted */
    paymentPlansDefaulted: number;
    /** Unit costs: verified and paid purchase line totals, by currency (company scope). */
    verifiedPaidUnitCosts: RevenueByCurrency[];
    verifiedOutstandingUnitCosts: RevenueByCurrency[];
    pendingVerificationUnitCosts: RevenueByCurrency[];
    /** Count of unit cost documents (non-deleted) for units in dashboard scope */
    totalUnitCostDocuments: number;
    rentals: RentalsSummary;
};

export type PeriodDatum = {
    month: string;  // e.g. "2024-01"
    /** The month's revenue per sale currency (revenue rows only). */
    revenue?: RevenueByCurrency[];
    count?: number;
};

export type RecentSaleItem = {
    _id: string;
    unit: { _id: string; name?: string; unitNumber?: string };
    finalPrice: number;
    saleDate: string;
    soldBy: { _id: string; name?: string; surname?: string; fullName?: string };
    /** Who bought the unit: the name the list shows (the staff seller is `soldBy`). */
    buyer?: { _id: string; name?: string; surname?: string };
    paymentType: string;
    /** Symbol and decimal places let the list print the price in the sale's own currency (UX-07). */
    saleCurrency: { _id: string; name?: string; symbol?: string; abbreviation?: string; decimalPlaces?: number };
};

export type ComparisonDatum = {
    current: number;
    previous: number;
    percentageChange: number;
};

/** Client / buyer / tenant shown on payment-alert cards. */
export type PaymentAlertClient = {
    _id: string;
    name?: string;
    surname?: string;
};

/** Single payment alert for dashboard (overdue or due-soon installment / reservation deposit). */
export type PaymentAlertItem = {
    /** Missing on older cached rows — treat as installment. */
    kind?: "installment" | "reservation" | "rent";
    unit: { _id: string; unitNumber?: string; name?: string };
    /** Buyer (sale installment), reservation client, or lease tenant. */
    client?: PaymentAlertClient;
    /** Shared due payload: what is left to pay (an installment's amount less its payments, an unpaid deposit, the rent left) and the installment dueDate or reservation expirationDate. */
    installment: { amount: number; dueDate: string };
    /** The amount's currency (sale, deposit or rent currency); missing when the record names none. */
    currency?: CurrencySimple;
    daysUntilDue: number;
    reservationId?: string;
    /** Sale id for installment alerts (payment-plan drill-down). */
    saleId?: string;
    /** Rental payment id for rent alerts. */
    rentalPaymentId?: string;
};

export type DashboardFormResponseType = {
    summary: DashboardSummary;
    revenueByPeriod: PeriodDatum[];
    salesByPeriod: PeriodDatum[];
    recentSales: RecentSaleItem[];
    /** Overdue and due-soon installments and unpaid reservation deposits (e.g. for Control Panel). */
    paymentAlerts?: PaymentAlertItem[];
    comparisons?: {
        revenue?: ComparisonDatum;
        sales?: ComparisonDatum;
    };
};
