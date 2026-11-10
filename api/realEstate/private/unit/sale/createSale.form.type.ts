import type {CreatePaymentPlanSaleFormType} from "../paymentPlan/createPaymentPlan.form.type";

export type CreateCashSaleFormType = {
    project?: string;
    edifice?: string;
    floor?: string;
    unit: string;
    soldBy: string;
    saleDate: string;
    localDiscount?: number;
    saleCurrency: string;
    buyer: string;
    purchaseContract?: string;
    additionalDocuments?: string[];
    notes?: string;
    transactionReference: string;
    reservationExchangeRate?: number;
    saleExchangeRate?: number;
};


/**
 * The unified create body the server validates (`createSaleFormSchema`): a cash sale, or one on a payment plan whose
 * plan fields are then required by the route.
 */
export type CreateSaleFormType = CreateCashSaleFormType
    & Partial<Omit<CreatePaymentPlanSaleFormType, keyof CreateCashSaleFormType>>
    & {
        paymentType: "cash" | "payment_plan";
        buyerCompany?: string;
    };
