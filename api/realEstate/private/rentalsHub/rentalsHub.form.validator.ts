import {z} from "zod";
import {isObjectIdZod, isEnumZod, isFormatZod, isIntegerZod, isStringZod} from "../../../../../core/helpers/zodBuilder";
import {
    LEASE_REGISTRY_STATUS_VALUES,
    RENTAL_PAYMENT_REGISTRY_STATUS_VALUES,
} from "./rentalsHub.constants";

const paginationShape = (languageCode: string | undefined) => ({
    page: isIntegerZod("page", languageCode, {min: 1}).optional(),
    limit: isIntegerZod("limit", languageCode, {min: 1, max: 100}).optional(),
});

const hierarchyShape = (languageCode: string | undefined) => ({
    project: isObjectIdZod("project", languageCode).optional(),
    edifice: isObjectIdZod("edifice", languageCode).optional(),
    floor: isObjectIdZod("floor", languageCode).optional(),
    unit: isObjectIdZod("unit", languageCode).optional(),
});

export function leasesListFormSchema(languageCode: string | undefined) {
    return z.object({
        ...paginationShape(languageCode),
        ...hierarchyShape(languageCode),
        search: isStringZod("search", languageCode).trim().optional(),
        status: isEnumZod("status", LEASE_REGISTRY_STATUS_VALUES, LEASE_REGISTRY_STATUS_VALUES.join(", "), languageCode).optional(),
        startDateFrom: isStringZod("startDateFrom", languageCode).trim().optional(),
        startDateTo: isStringZod("startDateTo", languageCode).trim().optional(),
    });
}

export function rentalPaymentsListFormSchema(languageCode: string | undefined) {
    return z.object({
        ...paginationShape(languageCode),
        ...hierarchyShape(languageCode),
        payment: isObjectIdZod("payment", languageCode).optional(),
        search: isStringZod("search", languageCode).trim().optional(),
        status: isEnumZod("status", RENTAL_PAYMENT_REGISTRY_STATUS_VALUES, RENTAL_PAYMENT_REGISTRY_STATUS_VALUES.join(", "), languageCode).optional(),
        dueDateFrom: isStringZod("dueDateFrom", languageCode).trim().optional(),
        dueDateTo: isStringZod("dueDateTo", languageCode).trim().optional(),
    });
}

export function rentalsCalendarFormSchema(languageCode: string | undefined) {
    return z.object({
        ...hierarchyShape(languageCode),
        month: isFormatZod("month", /^\d{4}-\d{2}$/, "YYYY-MM", languageCode),
    });
}
