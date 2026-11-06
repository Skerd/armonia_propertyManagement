import {z} from "zod";
import {isArrayOfObjectIdsZod, isObjectIdZod, stringMinLengthZod} from "../../../../../core/helpers/zodBuilder";

export function agentReportFormSchema(languageCode: string) {
    return z.object({
        dateFrom:  stringMinLengthZod("dateFrom", 1, languageCode),
        dateTo:    stringMinLengthZod("dateTo", 1, languageCode),
        projectId: isObjectIdZod("projectId", languageCode).optional(),
        agentIds:  isArrayOfObjectIdsZod("agentIds", languageCode).optional(),
    });
}
