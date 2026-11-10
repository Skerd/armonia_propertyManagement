import {z} from "zod";
import {isLocalDateZod, isObjectIdZod} from "../../../../../../core/helpers/zodBuilder";

/** The availability calendar's filters: which units, and the calendar days (yyyy-MM-dd, both included) to show. */
export function unitAvailabilityFormSchema(languageCode: string, form: any = null) {
    return z.object({
        unitId: isObjectIdZod(form?.["unitIdLabel"] || "unitId", languageCode).optional(),
        projectId: isObjectIdZod(form?.["projectIdLabel"] || "projectId", languageCode).optional(),
        floorId: isObjectIdZod(form?.["floorIdLabel"] || "floorId", languageCode).optional(),
        dateFrom: isLocalDateZod(form?.["dateFromLabel"] || "dateFrom", languageCode).optional(),
        dateTo: isLocalDateZod(form?.["dateToLabel"] || "dateTo", languageCode).optional(),
    });
}

export type UnitAvailabilityForm = z.infer<ReturnType<typeof unitAvailabilityFormSchema>>;
