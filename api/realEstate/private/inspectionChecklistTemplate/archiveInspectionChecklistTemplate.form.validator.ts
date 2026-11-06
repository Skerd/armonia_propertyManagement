import {z} from "zod";
import {isObjectIdZod, isStringZod} from "../../../../../core/helpers/zodBuilder";

export function archiveInspectionChecklistTemplateFormSchema(languageCode: string, form: any = null) {
    return z.object({
        _id: isObjectIdZod(form?.["_idLabel"] ?? "_id", languageCode),
        notes: isStringZod(form?.["notesLabel"] ?? "notes", languageCode).optional(),
    });
}
