import {z} from "zod";
import {stringMinLengthZod} from "../../../../../core/helpers/zodBuilder";

export function marketingStorySingleFormSchema(languageCode: string, form: any = null) {
    return z.object({
        storyId: stringMinLengthZod(form?.["storyIdLabel"] ?? "storyId", 1, languageCode),
    });
}
