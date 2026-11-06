import {z} from "zod";
import {isObjectIdZod, greaterThanOrEqualZod, isEnumZod, isIntegerZod, isStringZod} from "../../../../../core/helpers/zodBuilder";
import {
    CLIENT_REGISTRY_STATUS_VALUES,
    CONTRACT_REGISTRY_STATUS_VALUES,
    CONTRACT_REGISTRY_TYPE_VALUES,
} from "./contractsHub.constants";

const paginationShape = (languageCode: string | undefined) => ({
    page: isIntegerZod("page", languageCode, {min: 1}).optional(),
    limit: isIntegerZod("limit", languageCode, {min: 1, max: 100}).optional(),
});

const hierarchyShape = (languageCode: string) => ({
    project: isObjectIdZod("project", languageCode).optional(),
    edifice: isObjectIdZod("edifice", languageCode).optional(),
    floor: isObjectIdZod("floor", languageCode).optional(),
    unit: isObjectIdZod("unit", languageCode).optional(),
});

export function contractsListFormSchema(languageCode: string) {
    return z.object({
        ...paginationShape(languageCode),
        ...hierarchyShape(languageCode),
        search: isStringZod("search", languageCode).trim().optional(),
        contractType: isEnumZod("contractType", CONTRACT_REGISTRY_TYPE_VALUES, CONTRACT_REGISTRY_TYPE_VALUES.join(", "), languageCode).optional(),
        status: isEnumZod("status", CONTRACT_REGISTRY_STATUS_VALUES, CONTRACT_REGISTRY_STATUS_VALUES.join(", "), languageCode).optional(),
        signatureDateFrom: isStringZod("signatureDateFrom", languageCode).trim().optional(),
        signatureDateTo: isStringZod("signatureDateTo", languageCode).trim().optional(),
    });
}

export function clientsListFormSchema(languageCode: string) {
    return z.object({
        ...paginationShape(languageCode),
        ...hierarchyShape(languageCode),
        search: isStringZod("search", languageCode).trim().optional(),
        unitTypeId: isObjectIdZod("unitTypeId", languageCode).optional(),
        status: isEnumZod("status", CLIENT_REGISTRY_STATUS_VALUES, CLIENT_REGISTRY_STATUS_VALUES.join(", "), languageCode).optional(),
        valueMin: greaterThanOrEqualZod("valueMin", 0, languageCode).optional(),
        valueMax: greaterThanOrEqualZod("valueMax", 0, languageCode).optional(),
    });
}
