import {z} from "zod";
import {isObjectIdZod, isStringZod} from "../../../../../core/helpers/zodBuilder";
import {withTableFormValidator} from "../../../../../core/utilities/zod/shared.validator";

export function rentalPaymentFormSchema(languageCode: string, form: any = null) {
    return withTableFormValidator(languageCode, form, {
        unit: isObjectIdZod(form?.["unitLabel"] ?? "unit", languageCode).optional(),
        project: isObjectIdZod(form?.["projectLabel"] ?? "project", languageCode).optional(),
        edifice: isObjectIdZod(form?.["edificeLabel"] ?? "edifice", languageCode).optional(),
        floor: isObjectIdZod(form?.["floorLabel"] ?? "floor", languageCode).optional(),
        lease: isObjectIdZod(form?.["leaseLabel"] ?? "lease", languageCode).optional(),
        status: isStringZod(form?.["statusLabel"] ?? "status", languageCode).optional(),
    });
}
