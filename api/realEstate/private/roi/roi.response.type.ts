/** An amount in one currency, exact at that currency's decimal places (GLB-08). */
export type RoiMoney = {
    amount: number;
    decimals: number;
    currencySymbol?: string;
};

export type RoiUnitBreakdown = {
    unitId: string;
    unitName: string;
    unitNumber: string;
    status: string;
    /** The sale's final price, exact at the sale currency's decimal places (TD-F103). */
    salePrice?: RoiMoney;
    /** The unit's costs, one entry per currency they are in (never added across currencies); empty without costs. */
    costs: RoiMoney[];
    /** Sale price minus costs, in the sale's currency; left out when a cost is in another currency (UX-07). */
    netProfit?: RoiMoney;
    roiPercent?: number;
    /** The active lease's rent, at its currency's decimal places; the symbol only when the caller may read it (UX-07). */
    monthlyRent?: RoiMoney;
    /** (monthlyRent × 12 / salePrice) × 100; left out when the rent and the sale are in different currencies (GLB-08). */
    annualGrossYield?: number;
};

/** One currency's totals over the scope (TD-B223): revenue, costs and net profit are summed within a currency only. */
export type RoiCurrencyTotals = {
    decimals: number;
    currencySymbol?: string;
    totalRevenue: number;
    totalCosts: number;
    netProfit: number;
    roiPercent: number;
};

export type RoiScopeType = "project" | "edifice" | "floor" | "unit";

export type RoiProjectSummary = {
    scopeType: RoiScopeType;
    scopeLabel: string;
    projectId: string;
    projectName: string;
    totalUnits: number;
    soldUnits: number;
    availableUnits: number;
    rentedUnits: number;
    /** One entry per currency the scope's sales or costs are in, ordered by symbol; empty without either. */
    totals: RoiCurrencyTotals[];
    averageRoiPercent: number;
};

export type RoiResponse = {
    project?: RoiProjectSummary;
    units: RoiUnitBreakdown[];
    computedAt: string;
};
