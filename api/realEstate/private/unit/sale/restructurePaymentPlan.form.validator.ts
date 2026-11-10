import {z} from "zod";
import {arrayMinItemsZod, greaterThanOrEqualZod, inBetweenRangeZod, isIntegerZod, isLocalDateZod, isStringZod, stringMinLengthZod} from "../../../../../../core/helpers/zodBuilder";

export function restructurePaymentPlanFormSchema(languageCode: string, form: any = null) {
    const label = (name: string): string => form?.[`${name}Label`] ?? name;
    return z.object({
        _id: stringMinLengthZod(label("_id"), 1, languageCode),
        installments: arrayMinItemsZod(label("installments"), 1, languageCode, z.object({
            installmentNumber: isIntegerZod(label("installmentNumber"), languageCode, {min: 1}),
            dueDate:           isLocalDateZod(label("dueDate"), languageCode),
            amount:            greaterThanOrEqualZod(label("amount"), 0, languageCode),
            notes:             isStringZod(label("notes"), languageCode).optional(),
        })),
        startDate:    isLocalDateZod(label("startDate"), languageCode),
        endDate:      isLocalDateZod(label("endDate"), languageCode),
        interestRate: inBetweenRangeZod(label("interestRate"), 0, 100, languageCode).optional(),
        reason:       isStringZod(label("reason"), languageCode).optional(),
    });
}
