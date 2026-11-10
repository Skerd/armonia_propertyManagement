import {z} from "zod";
import {buildCreateZodSchema} from "../../../../../../core/helpers/schemaDefBuilder";
import {dateBeforeFieldZod, type ValidationContext} from "../../../../../../core/helpers/zodBuilder";
import {ReservationSchemaDef} from "./reservation.schema-def";

export function createReservationFormSchema(languageCode: string, form: any = null, _permissions?: unknown, _readPermissions?: unknown, context: ValidationContext = {}) {
    return dateBeforeFieldZod(
        "reservationDate",
        "expirationDate",
        languageCode,
        {
            dateField: form?.["reservationDateLabel"] || "reservationDate",
            otherField: form?.["expirationDateLabel"] || "expirationDate",
        },
    )(buildCreateZodSchema(ReservationSchemaDef, languageCode, form, context) as z.ZodObject<any>) as z.ZodObject<any>;
}
