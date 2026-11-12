/**
 * The list's "When" quick filter on the inspection day, counted from the company's today (GLB-09): today or later,
 * today only, or before today.
 */
export const INSPECTION_WHEN = ["upcoming", "today", "past"] as const;
export type InspectionWhen = (typeof INSPECTION_WHEN)[number];
