import {SUPPORTED_LOCALES, type SupportedLocale} from "../../../../../core/constants";
import type {ErpExportDataset} from "./erpExport.response.type";

export const ERP_EXPORT_COLUMN_FIELDS = [
    "id",
    "name",
    "unitName",
    "buyerName",
    "saleDate",
    "salePrice",
    "currency",
    "status",
    "agentName",
    "saleId",
    "saleName",
    "amount",
    "installmentNumber",
    "dueDate",
    "paidAt",
    "leaseName",
    "paidAmount",
    "projectName",
    "purchaseDate",
    "totalAmount",
    "verificationStatus",
    "paymentStatus",
] as const;

export type ErpExportColumnField = (typeof ERP_EXPORT_COLUMN_FIELDS)[number];

const COLUMN_LABELS: Record<SupportedLocale, Record<ErpExportColumnField, string>> = {
    "en-US": {
        id: "ID",
        name: "Name",
        unitName: "Unit",
        buyerName: "Buyer",
        saleDate: "Sale date",
        salePrice: "Sale price",
        currency: "Currency",
        status: "Status",
        agentName: "Agent",
        saleId: "Sale ID",
        saleName: "Sale",
        amount: "Amount",
        installmentNumber: "Installment #",
        dueDate: "Due date",
        paidAt: "Paid at",
        leaseName: "Lease",
        paidAmount: "Paid amount",
        projectName: "Project",
        purchaseDate: "Purchase date",
        totalAmount: "Total amount",
        verificationStatus: "Verification",
        paymentStatus: "Payment status",
    },
    "de-CH": {
        id: "ID",
        name: "Name",
        unitName: "Einheit",
        buyerName: "Käufer",
        saleDate: "Verkaufsdatum",
        salePrice: "Verkaufspreis",
        currency: "Währung",
        status: "Status",
        agentName: "Makler",
        saleId: "Verkaufs-ID",
        saleName: "Verkauf",
        amount: "Betrag",
        installmentNumber: "Rate Nr.",
        dueDate: "Fälligkeitsdatum",
        paidAt: "Bezahlt am",
        leaseName: "Mietvertrag",
        paidAmount: "Bezahlter Betrag",
        projectName: "Projekt",
        purchaseDate: "Kaufdatum",
        totalAmount: "Gesamtbetrag",
        verificationStatus: "Prüfung",
        paymentStatus: "Zahlungsstatus",
    },
    "fr-FR": {
        id: "ID",
        name: "Nom",
        unitName: "Unité",
        buyerName: "Acheteur",
        saleDate: "Date de vente",
        salePrice: "Prix de vente",
        currency: "Devise",
        status: "Statut",
        agentName: "Agent",
        saleId: "ID de vente",
        saleName: "Vente",
        amount: "Montant",
        installmentNumber: "Échéance n°",
        dueDate: "Date d'échéance",
        paidAt: "Payé le",
        leaseName: "Bail",
        paidAmount: "Montant payé",
        projectName: "Projet",
        purchaseDate: "Date d'achat",
        totalAmount: "Montant total",
        verificationStatus: "Vérification",
        paymentStatus: "Statut du paiement",
    },
    "it-IT": {
        id: "ID",
        name: "Nome",
        unitName: "Unità",
        buyerName: "Acquirente",
        saleDate: "Data di vendita",
        salePrice: "Prezzo di vendita",
        currency: "Valuta",
        status: "Stato",
        agentName: "Agente",
        saleId: "ID vendita",
        saleName: "Vendita",
        amount: "Importo",
        installmentNumber: "Rata n.",
        dueDate: "Data di scadenza",
        paidAt: "Pagato il",
        leaseName: "Contratto di locazione",
        paidAmount: "Importo pagato",
        projectName: "Progetto",
        purchaseDate: "Data di acquisto",
        totalAmount: "Importo totale",
        verificationStatus: "Verifica",
        paymentStatus: "Stato del pagamento",
    },
    "sq-AL": {
        id: "ID",
        name: "Emri",
        unitName: "Njësia",
        buyerName: "Blerësi",
        saleDate: "Data e shitjes",
        salePrice: "Çmimi i shitjes",
        currency: "Monedha",
        status: "Statusi",
        agentName: "Agjenti",
        saleId: "ID e shitjes",
        saleName: "Shitja",
        amount: "Shuma",
        installmentNumber: "Kësti #",
        dueDate: "Data e afatit",
        paidAt: "Paguar më",
        leaseName: "Qiraja",
        paidAmount: "Shuma e paguar",
        projectName: "Projekti",
        purchaseDate: "Data e blerjes",
        totalAmount: "Shuma totale",
        verificationStatus: "Verifikimi",
        paymentStatus: "Statusi i pagesës",
    },
};

const DATASET_SECTION_LABELS: Record<SupportedLocale, Record<ErpExportDataset, string>> = {
    "en-US": {
        sales: "Sales",
        commissions: "Commissions",
        paymentPlans: "Payment Plan Installments",
        rentalPayments: "Rental Payments",
        unitCosts: "Unit Costs",
    },
    "de-CH": {
        sales: "Verkäufe",
        commissions: "Provisionen",
        paymentPlans: "Raten der Zahlungspläne",
        rentalPayments: "Mietzahlungen",
        unitCosts: "Einheitskosten",
    },
    "fr-FR": {
        sales: "Ventes",
        commissions: "Commissions",
        paymentPlans: "Échéances des plans de paiement",
        rentalPayments: "Paiements de loyer",
        unitCosts: "Coûts des unités",
    },
    "it-IT": {
        sales: "Vendite",
        commissions: "Commissioni",
        paymentPlans: "Rate dei piani di pagamento",
        rentalPayments: "Pagamenti di affitto",
        unitCosts: "Costi delle unità",
    },
    "sq-AL": {
        sales: "Shitjet",
        commissions: "Komisionet",
        paymentPlans: "Këstet e planit të pagesës",
        rentalPayments: "Pagesat e qirasë",
        unitCosts: "Kostot e njësive",
    },
};

const MISC_LABELS: Record<SupportedLocale, {exportedAt: string}> = {
    "en-US": {exportedAt: "Exported at"},
    "de-CH": {exportedAt: "Exportiert am"},
    "fr-FR": {exportedAt: "Exporté le"},
    "it-IT": {exportedAt: "Esportato il"},
    "sq-AL": {exportedAt: "Eksportuar më"},
};

/** The exact locale, else one with the same language (`de-DE` → `de-CH`), else en-US. Shared with the propertyDevelopment export. */
export function resolveErpExportLocale(languageCode: string): SupportedLocale {
    const exact = SUPPORTED_LOCALES.find((code) => code === languageCode);
    if (exact) return exact;
    const prefix = languageCode.split("-")[0];
    return SUPPORTED_LOCALES.find((code) => code.startsWith(`${prefix}-`)) ?? "en-US";
}

function isColumnField(field: string): field is ErpExportColumnField {
    return (ERP_EXPORT_COLUMN_FIELDS as readonly string[]).includes(field);
}

export function getErpExportColumnLabel(field: string, languageCode: string): string {
    if (!isColumnField(field)) return field;
    return COLUMN_LABELS[resolveErpExportLocale(languageCode)][field];
}

export function getErpExportDatasetSectionLabel(dataset: ErpExportDataset, languageCode: string): string {
    return DATASET_SECTION_LABELS[resolveErpExportLocale(languageCode)][dataset];
}

export function getErpExportExportedAtLabel(languageCode: string): string {
    return MISC_LABELS[resolveErpExportLocale(languageCode)].exportedAt;
}
