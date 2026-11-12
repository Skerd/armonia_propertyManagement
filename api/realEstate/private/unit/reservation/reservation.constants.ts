export const RESERVATION_SOURCE_VALUES = ["agent", "portal", "referral", "walk_in", "social", "other"] as const;
export type ReservationSource = (typeof RESERVATION_SOURCE_VALUES)[number];

/**
 * The list's "When" quick filter on the expiration day, counted from the company's today (GLB-09): expiring within
 * {@link RESERVATION_EXPIRING_SOON_DAYS} days (the reminder emails' window), or already past it.
 */
export const RESERVATION_WHEN = ["expiring_soon", "expired"] as const;
export type ReservationWhen = (typeof RESERVATION_WHEN)[number];
export const RESERVATION_EXPIRING_SOON_DAYS = 3;
