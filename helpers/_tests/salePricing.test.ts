import {describe, expect, it} from "vitest";
import {fromMinor} from "../../../core/helpers/money";
import {computeSalePricing, type SalePricingInput} from "../salePricing";
import {allocatePlanInterest} from "../paymentPlanInterest";

const finalPrice = (input: SalePricingInput, saleDecimals = input.saleDecimals ?? 2) => {
    const result = computeSalePricing(input);
    return result.ok ? fromMinor(result.finalPriceMinor, saleDecimals) : result.code;
};

describe("computeSalePricing (D35)", () => {
    it("deducts a same-currency deposit from the price", () => {
        expect(finalPrice({unitPrice: "250000.00", depositAmount: "5000.00"})).toBe("245000.00");
    });

    it("converts a deposit in another currency with the reservation rate before deducting it", () => {
        // 5,000.00 EUR deposit at 0.9412 CHF per EUR = 4,706.00 CHF, off a CHF price
        const result = computeSalePricing({unitPrice: "250000.00", depositAmount: "5000.00", reservationExchangeRate: "0.9412"});
        expect(result.ok && [fromMinor(result.depositInSaleCurrencyMinor), fromMinor(result.finalPriceMinor)]).toEqual(["4706.00", "245294.00"]);
    });

    it("converts the unit price to the sale currency and deducts the deposit in the sale currency", () => {
        // 100,000.00 EUR unit sold in ALL (0 decimals) at 98.765; deposit 2,000 ALL in ALL
        expect(finalPrice({unitPrice: "100000.00", saleExchangeRate: "98.765", saleDecimals: 0, depositAmount: "2000", depositDecimals: 0}, 0))
            .toBe("9874500");
    });

    it("converts each amount once, rounding to the sale currency", () => {
        // 1,000.01 × 1.005 = 1,005.01005 → 1,005.01; deposit 10.00 × 1.005 = 10.05
        const result = computeSalePricing({unitPrice: "1000.01", saleExchangeRate: "1.005", depositAmount: "10", reservationExchangeRate: "1.005"});
        expect(result.ok && [fromMinor(result.priceInSaleCurrencyMinor), fromMinor(result.depositInSaleCurrencyMinor), fromMinor(result.finalPriceMinor)])
            .toEqual(["1005.01", "10.05", "994.96"]);
    });

    it("reproduces a discount typed as an amount from its unrounded percentage", () => {
        // 5,000.00 off 150,000.00 is 3.3333…%; the form posts the percentage unrounded
        const percent = (5000 / 150000) * 100;
        const result = computeSalePricing({unitPrice: "150000.00", discountPercent: percent});
        expect(result.ok && [fromMinor(result.discountMinor), fromMinor(result.finalPriceMinor)]).toEqual(["5000.00", "145000.00"]);
        // Rounded to two places it would not: 3.33 % is 4,995.00
        const rounded = computeSalePricing({unitPrice: "150000.00", discountPercent: 3.33});
        expect(rounded.ok && fromMinor(rounded.discountMinor)).toBe("4995.00");
    });

    it("refuses a deposit larger than the discounted price", () => {
        expect(finalPrice({unitPrice: "1000.00", discountPercent: 50, depositAmount: "500.01"})).toBe("final_price_negative");
        expect(finalPrice({unitPrice: "1000.00", discountPercent: 50, depositAmount: "500.00"})).toBe("0.00");
    });
});

describe("allocatePlanInterest refuses a schedule that leaves principal unpaid", () => {
    it("answers principal_residual when the installments fall short", () => {
        const result = allocatePlanInterest({
            financedPrincipal: 1000, annualRatePercent: 0, planStartDate: "2027-01-01", planEndDate: "2027-03-01",
            rows: [{installmentNumber: 1, dueDate: "2027-02-01", amount: 500}, {installmentNumber: 2, dueDate: "2027-03-01", amount: 499.99}],
        });
        expect(result).toEqual({ok: false, code: "principal_residual"});
    });
});
