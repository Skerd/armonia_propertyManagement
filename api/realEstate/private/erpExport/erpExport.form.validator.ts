import {z} from "zod";
import {isObjectIdZod, mustBeZod, isStringZod, arrayMinItemsZod} from "../../../../../core/helpers/zodBuilder";
import {ERP_EXPORT_DATASET_VALUES, ERP_EXPORT_FORMAT_VALUES} from "./erpExport.constants";

export function erpExportFormSchema(languageCode: string) {
    return z.object({
        datasets: arrayMinItemsZod("datasets", 1, languageCode, mustBeZod("datasets", [...ERP_EXPORT_DATASET_VALUES], languageCode)),
        format: mustBeZod("format", [...ERP_EXPORT_FORMAT_VALUES], languageCode).optional().default("json"),
        dateFrom: isStringZod("dateFrom", languageCode).optional(),
        dateTo: isStringZod("dateTo", languageCode).optional(),
        projectId: isObjectIdZod("projectId", languageCode).optional(),
    });
}
