import {z} from "zod";
import {
    greaterThanOrEqualZod,
    isArrayOfStringsZod,
    isEnumZod,
    isStringZod,
    stringMinLengthZod,
} from "../../../../../../core/helpers/zodBuilder";
import {UnitStatus} from "./unit.constants";

/** How many units one bulk change may touch. */
export const UNIT_BULK_MAX_ITEMS = 500;

const BULK_STATUSES = [UnitStatus.AVAILABLE, UnitStatus.UNAVAILABLE] as const;

function unitIdsZod(languageCode: string, form: any) {
    return isArrayOfStringsZod(form?.["unitIdsLabel"] ?? "unitIds", languageCode, {min: 1, max: UNIT_BULK_MAX_ITEMS, itemMin: 1});
}

/** One new price (and currency) for several units at once. */
export function bulkUpdateUnitPriceFormSchema(languageCode: string, form: any = null) {
    return z.object({
        unitIds:       unitIdsZod(languageCode, form),
        price:         greaterThanOrEqualZod(form?.["priceLabel"] ?? "price", 0, languageCode),
        priceCurrency: stringMinLengthZod(form?.["priceCurrencyLabel"] ?? "priceCurrency", 1, languageCode),
        reason:        isStringZod(form?.["reasonLabel"] ?? "reason", languageCode).optional(),
    });
}

/** Marks several units available or unavailable at once. */
export function bulkUpdateUnitStatusFormSchema(languageCode: string, form: any = null) {
    return z.object({
        unitIds: unitIdsZod(languageCode, form),
        status:  isEnumZod(form?.["statusLabel"] ?? "status", BULK_STATUSES, BULK_STATUSES.join(", "), languageCode),
    });
}
