import { z } from "zod";
import {
    inBetweenRangeZod,
    isObjectIdZod,
    isEnumZod,
    isStringZod,
} from "../../../../../core/helpers/zodBuilder";

export function dashboardFormSchema(languageCode: string, form: any = null) {
    return z.object({
        from: isStringZod(form?.["fromLabel"] ?? "from", languageCode).optional(),
        to: isStringZod(form?.["toLabel"] ?? "to", languageCode).optional(),
        period: isEnumZod(form?.["periodLabel"] ?? "period", ["week", "month"], "week, month", languageCode).optional(),
        recentSalesLimit: z.union([
            inBetweenRangeZod(form?.["recentSalesLimitLabel"] ?? "recentSalesLimit", 1, 50, languageCode),
            z.undefined(),
        ]),
        projectId: isObjectIdZod(form?.["projectIdLabel"] ?? "projectId", languageCode).optional(),
        edificeId: isObjectIdZod(form?.["edificeIdLabel"] ?? "edificeId", languageCode).optional(),
    });
}
