export type PayReservationForm = {
    _id: string;
    /** The company day the deposit was paid; absent → the company's today. */
    paidDate?: string;
}
