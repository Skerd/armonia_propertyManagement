import {z} from "zod";
import {isEnumZod, isObjectIdZod, isStringZod} from "../../../../../core/helpers/zodBuilder";
import {withTableFormValidator} from "../../../../../core/utilities/zod/shared.validator";
import {RENTAL_PAYMENT_WHEN} from "./rentalPayment.constants";

export function rentalPaymentFormSchema(languageCode: string, form: any = null) {
    return withTableFormValidator(languageCode, form, {
        unit: isObjectIdZod(form?.["unitLabel"] ?? "unit", languageCode).optional(),
        project: isObjectIdZod(form?.["projectLabel"] ?? "project", languageCode).optional(),
        edifice: isObjectIdZod(form?.["edificeLabel"] ?? "edifice", languageCode).optional(),
        floor: isObjectIdZod(form?.["floorLabel"] ?? "floor", languageCode).optional(),
        lease: isObjectIdZod(form?.["leaseLabel"] ?? "lease", languageCode).optional(),
        status: isStringZod(form?.["statusLabel"] ?? "status", languageCode).optional(),
        when: isEnumZod(form?.["whenLabel"] ?? "when", RENTAL_PAYMENT_WHEN, RENTAL_PAYMENT_WHEN.join(", "), languageCode).optional(),
    });
}
