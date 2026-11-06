import {z} from "zod";
import {stringMinLengthZod} from "../../../../../../core/helpers/zodBuilder";

/** The unit whose marketing booklet is generated. */
export function generateMarketingBookletFormSchema(languageCode: string, form: any = null) {
    return z.object({
        unitId: stringMinLengthZod(form?.["unitIdLabel"] ?? "unitId", 1, languageCode),
    });
}
