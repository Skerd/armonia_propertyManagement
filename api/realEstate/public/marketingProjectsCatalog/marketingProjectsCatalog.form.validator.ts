import {z} from "zod";
import {isObjectIdZod, isEnumZod, isStringZod, greaterThanOrEqualZod} from "../../../../../core/helpers/zodBuilder";

const MARKETING_PROPERTY_TYPES = ["apartment", "studio", "penthouse", "commercial", "villa"] as const;
const MARKETING_BEDROOM_FILTERS = ["any", "1", "2", "3", "4", "5", "6+"] as const;

export function marketingProjectsCatalogFormSchema(languageCode: string, form: any = null) {
    return z.object({
        search: isStringZod(form?.["searchLabel"] ?? "search", languageCode).optional(),
        tab: isEnumZod(form?.["tabLabel"] ?? "tab", ["real-estate", "co-ownership", "tokenization"], "real-estate, co-ownership, tokenization", languageCode).optional(),
        projectId: isObjectIdZod(form?.["projectIdLabel"] ?? "projectId", languageCode).optional(),
        city: isStringZod(form?.["cityLabel"] ?? "city", languageCode).optional(),
        propertyType: isEnumZod(form?.["propertyTypeLabel"] ?? "propertyType", MARKETING_PROPERTY_TYPES, MARKETING_PROPERTY_TYPES.join(", "), languageCode).optional(),
        bedrooms: isEnumZod(form?.["bedroomsLabel"] ?? "bedrooms", MARKETING_BEDROOM_FILTERS, MARKETING_BEDROOM_FILTERS.join(", "), languageCode).optional(),
        areaSqmMin: greaterThanOrEqualZod(form?.["areaSqmMinLabel"] ?? "areaSqmMin", 0, languageCode).optional(),
        priceMin: greaterThanOrEqualZod(form?.["priceMinLabel"] ?? "priceMin", 0, languageCode).optional(),
        priceMax: greaterThanOrEqualZod(form?.["priceMaxLabel"] ?? "priceMax", 0, languageCode).optional(),
    });
}
