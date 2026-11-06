import {z} from "zod";
import {isObjectIdZod, isStringZod} from "../../../../../../core/helpers/zodBuilder";

export function cancelScheduledInspectionFormSchema(languageCode: string, form: any = null) {
    return z.object({
        _id: isObjectIdZod(form?.["_idLabel"] || "_id", languageCode),
        cancellationReason: isStringZod(form?.["cancellationReasonLabel"] ?? "cancellationReason", languageCode).optional(),
    });
}
