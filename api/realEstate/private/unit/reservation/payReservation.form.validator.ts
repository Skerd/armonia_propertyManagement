import {z} from "zod";
import {isLocalDateZod, isObjectIdZod, notInTheFutureZod} from "../../../../../../core/helpers/zodBuilder";
import type {ValidationContext} from "../../../../../../core/helpers/zodBuilder";

/** Marking a deposit paid: an earlier paid day may be given, never a future one in the company's zone (D116). */
export function payReservationFormSchema(languageCode: string, form: any = null, _permissions?: unknown, _readPermissions?: unknown, context: ValidationContext = {}) {
    return z.object({
        _id: isObjectIdZod(form?.["_idLabel"] || "_id", languageCode),
        paidDate: isLocalDateZod(form?.["paidDateLabel"] || "paidDate", languageCode).pipe(
            notInTheFutureZod(form?.["paidDateLabel"] || "paidDate", context.timeZone, languageCode),
        ).optional(),
    });
}
