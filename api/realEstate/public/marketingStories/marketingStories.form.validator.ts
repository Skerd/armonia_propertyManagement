import {z} from "zod";
import {isStringZod, isIntegerZod} from "../../../../../core/helpers/zodBuilder";

export function marketingStoriesFormSchema(languageCode: string, form: any = null) {
    return z.object({
        projectId: isStringZod(form?.["projectIdLabel"] ?? "projectId", languageCode).optional(),
        edificeId: isStringZod(form?.["edificeIdLabel"] ?? "edificeId", languageCode).optional(),
        unitId: isStringZod(form?.["unitIdLabel"] ?? "unitId", languageCode).optional(),
        storyTypeId: isStringZod(form?.["storyTypeIdLabel"] ?? "storyTypeId", languageCode).optional(),
        limit: isIntegerZod(form?.["limitLabel"] ?? "limit", languageCode, {min: 1, max: 50}).optional(),
    });
}
