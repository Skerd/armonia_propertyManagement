import {isEnumZod, isObjectIdZod} from "../../../../../../core/helpers/zodBuilder";
import {withTableFormValidator} from "../../../../../../core/utilities/zod/shared.validator";
import {RESERVATION_WHEN} from "./reservation.constants";

export function reservationFormSchema(languageCode: string, form: any = null) {
    return withTableFormValidator(languageCode, form, {
        unit: isObjectIdZod(form?.["unitLabel"] ?? "unit", languageCode).optional(),
        project: isObjectIdZod(form?.["projectLabel"] ?? "project", languageCode).optional(),
        edifice: isObjectIdZod(form?.["edificeLabel"] ?? "edifice", languageCode).optional(),
        floor: isObjectIdZod(form?.["floorLabel"] ?? "floor", languageCode).optional(),
        when: isEnumZod(form?.["whenLabel"] ?? "when", RESERVATION_WHEN, RESERVATION_WHEN.join(", "), languageCode).optional(),
    });
}
