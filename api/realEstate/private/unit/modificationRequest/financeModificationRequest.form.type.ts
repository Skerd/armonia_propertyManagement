export type FinanceModificationRequestFormType = {
    _id: string;                     // Required: Request ID
    totalCost: number;               // Required: Total cost
    currency: string;                // Required: Currency ID
    costBreakdown?: {                // Optional: Cost breakdown
        item: string;
        cost: number;
        quantity?: number;
        unit?: string;
        source?: "engineer_material" | "manual"; // Where the line came from (engineer material plan or typed by finance)
    }[];
    media?: (string | File)[];      // Optional: Media IDs or picked files (invoices, quotes, etc.); `onPost` uploads the files and sends their ids
    notes?: string;                 // Optional: Finance notes
    estimatedCompletionDate?: string; // Optional: Estimated completion date (ISO string)
}