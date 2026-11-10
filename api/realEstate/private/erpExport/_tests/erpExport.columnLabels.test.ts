import {describe, expect, it} from "vitest";
import {SUPPORTED_LOCALES} from "../../../../../../core/constants";
import {
    ERP_EXPORT_COLUMN_FIELDS,
    getErpExportColumnLabel,
    getErpExportDatasetSectionLabel,
    getErpExportExportedAtLabel,
    resolveErpExportLocale,
} from "../erpExport.columnLabels";

describe("propertyManagement ERP export labels", () => {
    it("headers are translated in every shipped locale, not English fallbacks", () => {
        for (const locale of SUPPORTED_LOCALES.filter((code) => code !== "en-US")) {
            expect(getErpExportColumnLabel("buyerName", locale)).not.toBe(getErpExportColumnLabel("buyerName", "en-US"));
            expect(getErpExportDatasetSectionLabel("sales", locale)).not.toBe(getErpExportDatasetSectionLabel("sales", "en-US"));
            expect(getErpExportExportedAtLabel(locale)).not.toBe(getErpExportExportedAtLabel("en-US"));
        }
        expect(getErpExportColumnLabel("dueDate", "de-CH")).toBe("Fälligkeitsdatum");
    });

    it("every column has a label in every locale", () => {
        for (const locale of SUPPORTED_LOCALES) {
            for (const field of ERP_EXPORT_COLUMN_FIELDS) {
                expect(getErpExportColumnLabel(field, locale)).not.toBe(field);
            }
        }
    });

    it("resolves a regional variant to the shipped locale of the same language, else en-US", () => {
        expect(resolveErpExportLocale("de-DE")).toBe("de-CH");
        expect(resolveErpExportLocale("fr-CH")).toBe("fr-FR");
        expect(resolveErpExportLocale("it")).toBe("it-IT");
        expect(resolveErpExportLocale("es-ES")).toBe("en-US");
        expect(getErpExportColumnLabel("unknownColumn", "de-CH")).toBe("unknownColumn");
    });
});
