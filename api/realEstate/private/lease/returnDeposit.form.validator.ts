import {z} from "zod";
import {isObjectIdZod, isStringZod} from "../../../../../core/helpers/zodBuilder";

export function returnDepositFormSchema(languageCode: string, form: any = null) {
    return z.object({
        _id: isObjectIdZod(form?.["_idLabel"] ?? "_id", languageCode),
        depositReturnedAt: isStringZod(form?.["depositReturnedAtLabel"] ?? "depositReturnedAt", languageCode).optional(),
    });
}
