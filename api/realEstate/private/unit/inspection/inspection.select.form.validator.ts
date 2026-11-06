import {z} from "zod";
import {isObjectIdZod, isBooleanZod} from "../../../../../../core/helpers/zodBuilder";
import {withSelectFormValidator} from "../../../../../../core/utilities/zod/shared.validator";

export function validateInspectionSelectForm(languageCode: string, form: any = null) {
    return withSelectFormValidator(languageCode, form, {
        notId: isObjectIdZod(form?.["notIdLabel"] ?? "notId", languageCode).optional(),
        followUp: isBooleanZod(form?.["followUpLabel"] ?? "followUp", languageCode).optional(),
    });
}
