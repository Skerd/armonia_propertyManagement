import {z} from "zod";
import {isArrayOfObjectIdsZod, isLocalDateZod, isObjectIdZod} from "../../../../../core/helpers/zodBuilder";

export function agentReportFormSchema(languageCode: string) {
    return z.object({
        // The company's calendar days (`YYYY-MM-DD`, D115); the report covers both whole days.
        dateFrom:  isLocalDateZod("dateFrom", languageCode),
        dateTo:    isLocalDateZod("dateTo", languageCode),
        projectId: isObjectIdZod("projectId", languageCode).optional(),
        agentIds:  isArrayOfObjectIdsZod("agentIds", languageCode).optional(),
    });
}
