import {z} from "zod";
import {arrayItemDateWithinFieldsZod, dateAfterFieldZod, greaterThanOrEqualZod, greaterThanZod, inBetweenRangeZod, isArrayOfFilesZod, isArrayOfObjectIdsZod, isObjectIdZod, notEmptyZod, notInTheFutureZod, isLocalDateZod, stringMaxLengthZod, isBooleanZod, isEnumZod, arrayMinItemsZod, isStringZod, mustBeZod, positiveNumberZod} from "../../../../../../core/helpers/zodBuilder";
import type {ValidationContext} from "../../../../../../core/helpers/zodBuilder";
import {SALE_LONG_TEXT_MAX, SALE_SHORT_TEXT_MAX} from "./sale.schema-def";

export function createCashSaleFormSchema(languageCode: string, form: any = null, _permissions?: unknown, _readPermissions?: unknown, context: ValidationContext = {}) {
    return z.object({
        project: isStringZod(form?.["projectLabel"] || "project", languageCode).optional(),
        edifice: isStringZod(form?.["edificeLabel"] || "edifice", languageCode).optional(),
        floor: isStringZod(form?.["floorLabel"] || "floor", languageCode).optional(),

        unit: isObjectIdZod(form?.["unitLabel"] || "unit", languageCode),
        soldBy: isObjectIdZod(form?.["soldByLabel"] || "soldBy", languageCode),
        buyer: isObjectIdZod(form?.["buyerLabel"] || "buyer", languageCode),
        saleDate: isLocalDateZod(form?.["saleDateLabel"] || "saleDate", languageCode).pipe(
            notInTheFutureZod(form?.["saleDateLabel"] || "saleDate", context.timeZone, languageCode),
        ),
        saleCurrency: isObjectIdZod(form?.["saleCurrencyLabel"] || "saleCurrency", languageCode),
        localDiscount: inBetweenRangeZod(form?.["localDiscountLabel"] || "localDiscount", 0, 100, languageCode).optional(),
        transactionReference: notEmptyZod(form?.["transactionReferenceLabel"] || "transactionReference", languageCode).pipe(
            stringMaxLengthZod(form?.["transactionReferenceLabel"] || "transactionReference", SALE_SHORT_TEXT_MAX, languageCode),
        ).optional(),
        notes: stringMaxLengthZod(form?.["notesLabel"] || "notes", SALE_LONG_TEXT_MAX, languageCode).optional(),

        purchaseContract: form
            ? isArrayOfFilesZod(form?.["purchaseContractLabel"] || "purchaseContract", languageCode).optional()
            : isObjectIdZod(form?.["purchaseContractLabel"] || "purchaseContract", languageCode).optional(),
        additionalDocuments: form ? isArrayOfFilesZod(form?.["additionalDocumentsLabel"] || "additionalDocuments", languageCode).optional() : isArrayOfObjectIdsZod(form?.["additionalDocumentsLabel"] || "additionalDocuments", languageCode).optional(),

        // The server receives form data (text): a rate may be absent or empty there (it is needed only where the
        // currencies differ, which the route checks), but a rate that is sent must read as a number above zero.
        reservationExchangeRate: !!form ? greaterThanZod(form?.["reservationExchangeRateLabel"] || "reservationExchangeRate", 0, languageCode) : z.union([positiveNumberZod("reservationExchangeRate", languageCode), mustBeZod("reservationExchangeRate", [""], languageCode)]).optional(),
        saleExchangeRate: !!form ? greaterThanZod(form?.["saleExchangeRateLabel"] || "saleExchangeRate", 0, languageCode) : z.union([positiveNumberZod("saleExchangeRate", languageCode), mustBeZod("saleExchangeRate", [""], languageCode)]).optional(),
    });
}

const _installmentSchema = (languageCode: string, form: any = null) =>
    z.object({
        installmentNumber: greaterThanOrEqualZod(form?.["installmentNumberLabel"] || "installmentNumber", 1, languageCode),
        dueDate: isLocalDateZod(form?.["dueDateLabel"] || "dueDate", languageCode),
        amount: greaterThanZod(form?.["amountLabel"] || "amount", 0, languageCode),
        principalAmount: greaterThanOrEqualZod(form?.["principalAmountLabel"] || "principalAmount", 0, languageCode).optional(),
        interestAmount: greaterThanOrEqualZod(form?.["interestAmountLabel"] || "interestAmount", 0, languageCode).optional(),
        notes: stringMaxLengthZod(form?.["paymentPlanNotesLabel"] ?? "paymentPlanNotesLabel", SALE_LONG_TEXT_MAX, languageCode).optional(),
    });

/** Unified create schema: cash + optional payment-plan fields. `paymentType` discriminates the path in buildCreateData. */
export function createSaleFormSchema(languageCode: string, form: any = null, _permissions?: unknown, _readPermissions?: unknown, context: ValidationContext = {}) {
    const schema = createCashSaleFormSchema(languageCode, form, undefined, undefined, context).extend({
        paymentType: isEnumZod(form?.["paymentTypeLabel"] ?? "paymentType", ["cash", "payment_plan"], "cash, payment_plan", languageCode),
        downPayment: greaterThanOrEqualZod(form?.["downPaymentLabel"] || "downPayment", 0, languageCode).optional(),
        interestRate: inBetweenRangeZod(form?.["interestRateLabel"] || "interestRate", 0, 100, languageCode).optional(),
        gracePeriodDays: greaterThanOrEqualZod(form?.["gracePeriodDaysLabel"] || "gracePeriodDays", 0, languageCode).optional(),
        lateFeePercentage: inBetweenRangeZod(form?.["lateFeePercentageLabel"] || "lateFeePercentage", 0, 100, languageCode).optional(),
        downPaymentPaid: isBooleanZod(form?.["downPaymentPaidLabel"] ?? "downPaymentPaid", languageCode).optional(),
        downPaymentDate: isLocalDateZod(form?.["downPaymentDateLabel"] || "downPaymentDate", languageCode).pipe(
            notInTheFutureZod(form?.["downPaymentDateLabel"] || "downPaymentDate", context.timeZone, languageCode),
        ).optional(),
        numberOfInstallments: greaterThanOrEqualZod(form?.["numberOfInstallmentsLabel"] || "numberOfInstallments", 1, languageCode).optional(),
        startDate: isLocalDateZod(form?.["startDateLabel"] || "startDate", languageCode).optional(),
        endDate: isLocalDateZod(form?.["endDateLabel"] || "endDate", languageCode).optional(),
        installments: z.preprocess(
            (value) => {
                if (typeof value !== "string") return value;
                try { return JSON.parse(value); } catch { return value; }
            },
            arrayMinItemsZod(form?.["installmentsLabel"] || "installments", 1, languageCode, _installmentSchema(languageCode, form)).optional(),
        ).optional(),
        paymentPlanNotes: stringMaxLengthZod(form?.["paymentPlanNotesLabel"] || "paymentPlanNotes", SALE_LONG_TEXT_MAX, languageCode).optional(),
        buyerCompany: z.union([isObjectIdZod(form?.["buyerCompanyLabel"] || "buyerCompany", languageCode), mustBeZod(form?.["buyerCompanyLabel"] || "buyerCompany", [""], languageCode)]).optional(),
    });

    return dateAfterFieldZod(
        "endDate",
        "startDate",
        languageCode,
        {
            dateField: form?.["endDateLabel"] || "endDate",
            otherField: form?.["startDateLabel"] || "startDate",
        },
    )(
        arrayItemDateWithinFieldsZod(
            "installments",
            "dueDate",
            "startDate",
            "endDate",
            languageCode,
            {
                dateField: form?.["dueDateLabel"] || "dueDate",
                minField: form?.["startDateLabel"] || "startDate",
                maxField: form?.["endDateLabel"] || "endDate",
            },
        )(schema) as z.ZodObject<any>,
    ) as z.ZodObject<any>;
}
