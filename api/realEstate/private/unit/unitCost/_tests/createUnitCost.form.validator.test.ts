import {describe, expect, it} from "vitest";
import {generateZodCreateUnitCostFormSchema} from "../createUnitCost.form.validator";

const body = {
    purchasePerson: "64b7f0c2a1b2c3d4e5f60718",
    purchaseDate: "2026-11-13",
    currency: "64b7f0c2a1b2c3d4e5f6071b",
};
// A new expenditure line as the form adds it (TD-F88): category and unit left for the user to pick.
const newLine = {title: "Tiles", category: "", amount: 1, unit: "", pricePerUnit: 12.5, media: []};

const failedPaths = (form: Record<string, unknown>) => {
    const result = generateZodCreateUnitCostFormSchema("en-US").safeParse(form);
    return result.success ? [] : result.error.issues.map((issue) => issue.path.join("."));
};

describe("a unit cost's expenditure lines", () => {
    it("refuses a line whose category and unit were never picked", () => {
        expect(failedPaths({...body, expenditureItems: [newLine]})).toEqual(["expenditureItems.0.category", "expenditureItems.0.unit"]);
    });

    it("accepts the line once both are picked", () => {
        expect(failedPaths({...body, expenditureItems: [{...newLine, category: "finishes_flooring", unit: "piece"}]})).toEqual([]);
    });
});
