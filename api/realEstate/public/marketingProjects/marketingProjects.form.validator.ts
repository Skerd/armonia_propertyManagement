import {z} from "zod";
import {isEnumZod, isStringZod} from "../../../../../core/helpers/zodBuilder";

export function marketingProjectsFormSchema(languageCode: string, form: any = null) {
    return z.object({
        tab: isEnumZod(form?.["tabLabel"] ?? "tab", ["real-estate", "co-ownership", "tokenization"], "real-estate, co-ownership, tokenization", languageCode).optional(),
        search: isStringZod(form?.["searchLabel"] ?? "search", languageCode).optional(),
    });
}
