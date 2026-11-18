import type {RevenueByCurrency} from "../dashboard/dashboard.form.response.type";

export type AgentReportEntry = {
    agent: {_id: string; name?: string; surname?: string};
    totalSales: number;
    cashSales: number;
    paymentPlanSales: number;
    totalReservations: number;
    convertedReservations: number;
    conversionRate: number;
    /** One row per currency: commissions in two currencies are never added together (GLB-08). */
    commissionsPaid: RevenueByCurrency[];
    commissionsPending: RevenueByCurrency[];
    averageCommissionRate: number;
};

export type AgentReportResponseType = {
    entries: AgentReportEntry[];
    period: {from: string; to: string};
};
