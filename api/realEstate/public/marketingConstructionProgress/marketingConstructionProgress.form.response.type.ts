/** Construction progress for a project's public page, served by propertyDevelopment, which re-exports this contract. No propertyManagement screen reads it since its public section was removed (TD-B172): it belongs in propertyDevelopment. */
export type MarketingMilestone = {
    id: string;
    title: string;
    status: string;
    plannedStart?: string;
    plannedEnd?: string;
    actualStart?: string;
    actualEnd?: string;
    weightPercent?: number;
};

export type MarketingConstructionUpdate = {
    id: string;
    title: string;
    description?: string;
    progressPercent: number;
    updateDate: string;
    photos: string[];
};

export type MarketingConstructionProgress = {
    /** Weighted milestone completion 0–100, or null when no milestones exist. */
    overallPercent: number | null;
    /** progressPercent of the most recent construction update, if any. */
    latestUpdatePercent: number | null;
    milestones: MarketingMilestone[];
    updates: MarketingConstructionUpdate[];
};

export type MarketingConstructionProgressFormResponseType = {
    progress: MarketingConstructionProgress;
};
