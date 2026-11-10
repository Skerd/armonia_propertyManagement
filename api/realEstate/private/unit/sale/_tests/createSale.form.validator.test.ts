import {describe, expect, it} from "vitest";
import {createSaleFormSchema} from "../createSale.form.validator";

// What the sale route receives: form data, so every value is text.
const serverBody = {
    unit: "64b7f0c2a1b2c3d4e5f60718",
    soldBy: "64b7f0c2a1b2c3d4e5f60719",
    buyer: "64b7f0c2a1b2c3d4e5f6071a",
    saleDate: "2026-01-15",
    saleCurrency: "64b7f0c2a1b2c3d4e5f6071b",
    paymentType: "cash",
};

const failedPaths = (body: Record<string, unknown>) => {
    const result = createSaleFormSchema("en-US").safeParse(body);
    return result.success ? [] : result.error.issues.map((issue) => issue.path.join("."));
};

describe("createSaleFormSchema on the server", () => {
    it.each(["saleExchangeRate", "reservationExchangeRate"])("refuses a %s that is not a number above zero", (field) => {
        for (const value of ["abc", "0", "-1.5"]) {
            expect(failedPaths({...serverBody, [field]: value})).toEqual([field]);
        }
    });

    it("accepts the rates as numeric text, or without them", () => {
        expect(failedPaths({...serverBody, saleExchangeRate: "1.0825", reservationExchangeRate: "0.94"})).toEqual([]);
        expect(failedPaths({...serverBody, saleExchangeRate: ""})).toEqual([]);
        expect(failedPaths(serverBody)).toEqual([]);
    });

    it("hands the route the rate as a number", () => {
        const result = createSaleFormSchema("en-US").safeParse({...serverBody, saleExchangeRate: "1.0825"});
        expect(result.success && result.data.saleExchangeRate).toBe(1.0825);
    });
});
