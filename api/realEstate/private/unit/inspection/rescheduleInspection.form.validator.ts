import {z} from "zod";
import {isLocalDateZod, isObjectIdZod} from "../../../../../../core/helpers/zodBuilder";

/** The new day of a scheduled or rescheduled inspection: a calendar day, like `inspectionDate` (GLB-09). */
export function rescheduleInspectionFormSchema(languageCode: string, form: any = null) {
    return z.object({
        _id: isObjectIdZod(form?.["_idLabel"] ?? "_id", languageCode),
        inspectionDate: isLocalDateZod(form?.["inspectionDateLabel"] ?? "inspectionDate", languageCode),
    });
}

export type RescheduleInspectionFormType = z.infer<ReturnType<typeof rescheduleInspectionFormSchema>>;
