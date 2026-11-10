import {z} from "zod";
import {isArrayOfFilesZod, isLocalDateZod, isObjectIdZod, notInTheFutureZod, stringMaxLengthZod} from "../../../../../../core/helpers/zodBuilder";
import type {ValidationContext} from "../../../../../../core/helpers/zodBuilder";
import {SALE_SHORT_TEXT_MAX} from "./sale.schema-def";

export function recordTitleTransferFormSchema(languageCode: string, form: any = null, _permissions?: unknown, _readPermissions?: unknown, context: ValidationContext = {}) {
    return z.object({
        _id: isObjectIdZod(form?.["_idLabel"] || "_id", languageCode),
        titleTransferDate: isLocalDateZod(form?.["titleTransferDateLabel"] || "titleTransferDate", languageCode).pipe(
            notInTheFutureZod(form?.["titleTransferDateLabel"] || "titleTransferDate", context.timeZone, languageCode),
        ),
        deedNumber: stringMaxLengthZod(form?.["deedNumberLabel"] || "deedNumber", SALE_SHORT_TEXT_MAX, languageCode).optional(),
        notaryName: stringMaxLengthZod(form?.["notaryNameLabel"] || "notaryName", SALE_SHORT_TEXT_MAX, languageCode).optional(),
        titleTransferCertificate: form
            ? isArrayOfFilesZod(form?.["titleTransferCertificateLabel"] || "titleTransferCertificate", languageCode).optional()
            : isObjectIdZod(form?.["titleTransferCertificateLabel"] || "titleTransferCertificate", languageCode).optional(),
    });
}
