import {z} from "zod";
import {isObjectIdZod, isEnumZod, isFormatZod, isIntegerZod, isStringZod} from "../../../../../core/helpers/zodBuilder";
import {
    PAYMENTS_HUB_DATE_FIELD_VALUES,
    PAYMENTS_HUB_GROUP_BY_VALUES,
    PAYMENTS_HUB_KIND_VALUES,
    PAYMENTS_HUB_STATUS_VALUES,
} from "./paymentsHub.constants";

const paginationShape = (languageCode: string | undefined) => ({
    page: isIntegerZod("page", languageCode, {min: 1}).optional(),
    limit: isIntegerZod("limit", languageCode, {min: 1, max: 100}).optional(),
});

// `languageCode` may be undefined: validateFormZod falls back to an env constant
// that is itself optional. `isObjectIdZod` defaults to en-US in that case.
const scopeShape = (languageCode: string | undefined) => ({
    project: isObjectIdZod("project", languageCode).optional(),
    edifice: isObjectIdZod("edifice", languageCode).optional(),
    floor: isObjectIdZod("floor", languageCode).optional(),
    unit: isObjectIdZod("unit", languageCode).optional(),
    sale: isObjectIdZod("sale", languageCode).optional(),
    plan: isObjectIdZod("plan", languageCode).optional(),
    search: isStringZod("search", languageCode).trim().optional(),
    status: isEnumZod("status", PAYMENTS_HUB_STATUS_VALUES, PAYMENTS_HUB_STATUS_VALUES.join(", "), languageCode).optional(),
    kind: isEnumZod("kind", PAYMENTS_HUB_KIND_VALUES, PAYMENTS_HUB_KIND_VALUES.join(", "), languageCode).optional(),
});

const dateRangeShape = (languageCode: string | undefined) => ({
    dateField: isEnumZod("dateField", PAYMENTS_HUB_DATE_FIELD_VALUES, PAYMENTS_HUB_DATE_FIELD_VALUES.join(", "), languageCode).optional(),
    dateFrom: isStringZod("dateFrom", languageCode).trim().optional(),
    dateTo: isStringZod("dateTo", languageCode).trim().optional(),
});

export function paymentsListFormSchema(languageCode: string | undefined) {
    return z.object({
        ...paginationShape(languageCode),
        ...scopeShape(languageCode),
        ...dateRangeShape(languageCode),
        sortOrder: isEnumZod("sortOrder", ["asc", "desc"], "asc, desc", languageCode).optional(),
    });
}

export function paymentsCalendarFormSchema(languageCode: string | undefined) {
    return z.object({
        ...scopeShape(languageCode),
        month: isFormatZod("month", /^\d{4}-\d{2}$/, "YYYY-MM", languageCode),
    });
}

export function paymentsSummaryFormSchema(languageCode: string | undefined) {
    return z.object({
        ...scopeShape(languageCode),
        ...dateRangeShape(languageCode),
        groupBy: isEnumZod("groupBy", PAYMENTS_HUB_GROUP_BY_VALUES, PAYMENTS_HUB_GROUP_BY_VALUES.join(", "), languageCode).optional(),
    });
}
