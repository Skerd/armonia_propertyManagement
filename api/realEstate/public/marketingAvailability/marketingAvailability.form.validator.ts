import {z} from "zod";
import {isObjectIdZod, isFormatZod} from "../../../../../core/helpers/zodBuilder";

export function marketingAvailabilityFormSchema(languageCode: string, form: any = null) {
    return z.object({
        projectId: isObjectIdZod(form?.["projectIdLabel"] ?? "projectId", languageCode),
        month: isFormatZod(form?.["monthLabel"] ?? "month", /^\d{4}-\d{2}$/, "YYYY-MM", languageCode),
    });
}
