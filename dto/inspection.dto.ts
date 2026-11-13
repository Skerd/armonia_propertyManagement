export type InspectionSimple = {
    _id: string;
    name: string;
    /** With the date, what a link to the inspection reads ("Follow-up · 20 Nov 2026"), not its code (TD-B201). */
    type: string;
    inspectionDate: string;
};
