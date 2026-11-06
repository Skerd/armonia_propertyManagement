import z from "zod";
import {getValidationMessage, isObjectIdZod, isEnumZod, isIntegerZod} from "../../../../../../core/helpers/zodBuilder";
import {MANUAL_SALE_CLIENT_EMAIL_ACTIONS} from "./manualSaleClientEmail.form.type";

export function manualSaleClientEmailFormSchema(
    languageCode: string | undefined,
    _form?: unknown,
    _sanitizedWriteFields?: unknown,
    _sanitizedReadFields?: unknown
) {
    const lang = languageCode ?? "en-US";
    return z
        .object({
            _id: isObjectIdZod("_id", lang),
            action: isEnumZod("action", MANUAL_SALE_CLIENT_EMAIL_ACTIONS, MANUAL_SALE_CLIENT_EMAIL_ACTIONS.join(", "), lang),
            installmentNumber: isIntegerZod("installmentNumber", lang, {min: 1}).optional(),
        })
        .refine(
            (data) => data.action === "send_sale_confirmation" || data.installmentNumber != null,
            {
                message: getValidationMessage("number", "notEmpty", ["installmentNumber"], lang),
                path: ["installmentNumber"],
            }
        );
}
