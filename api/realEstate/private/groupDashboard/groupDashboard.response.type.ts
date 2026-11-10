/**
 * An amount in one currency (GLB-08: never summed across currencies). Each company keeps its own currency rows, so
 * across the group a currency is matched by its abbreviation.
 */
export type GroupMoney = {
    currency: string;
    symbol?: string;
    value: number;
};

export type BranchKpi = {
    companyId: string;
    companyName: string;
    totalUnits: number;
    availableUnits: number;
    soldUnits: number;
    rentedUnits: number;
    totalRevenue: GroupMoney[];
    totalCommissions: GroupMoney[];
    activeLeases: number;
    openSnags: number;
};

export type GroupDashboardResponse = {
    groupName?: string;
    isHeadquarters: boolean;
    branches: BranchKpi[];
    totals: Omit<BranchKpi, "companyId" | "companyName">;
    computedAt: string;
};
