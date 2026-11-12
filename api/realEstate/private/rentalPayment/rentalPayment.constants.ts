/**
 * The list's "When" quick filter on the due day, counted from the company's today (GLB-09): due today or later, due
 * before today and still open (pending, partially paid or overdue), or due before today whatever its state.
 */
export const RENTAL_PAYMENT_WHEN = ["upcoming", "overdue", "past"] as const;
export type RentalPaymentWhen = (typeof RENTAL_PAYMENT_WHEN)[number];
