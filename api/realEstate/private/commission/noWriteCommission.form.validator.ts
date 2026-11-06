import {z} from "zod";
import {isStringZod} from "../../../../../core/helpers/zodBuilder";

/** Commissions are created by sales and change only through their actions: the CRUD create route takes nothing. */
export function noCreateCommissionFormSchema(_languageCode: string, _form: any = null) {
    return z.looseObject({});
}

/** The CRUD edit route changes nothing for a commission; it only reads the id. */
export function noEditCommissionFormSchema(languageCode: string, form: any = null) {
    return z.looseObject({
        _id: isStringZod(form?.["_idLabel"] ?? "_id", languageCode),
    });
}
