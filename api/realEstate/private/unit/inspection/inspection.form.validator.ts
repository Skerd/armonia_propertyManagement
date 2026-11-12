import {isEnumZod} from "../../../../../../core/helpers/zodBuilder";
import {withTableFormValidator} from "../../../../../../core/utilities/zod/shared.validator";
import {INSPECTION_WHEN} from "./inspection.constants";

export function inspectionFormSchema(languageCode: string, form: any = null) {
    return withTableFormValidator(languageCode, form, {
        when: isEnumZod(form?.["whenLabel"] ?? "when", INSPECTION_WHEN, INSPECTION_WHEN.join(", "), languageCode).optional(),
    });
}
