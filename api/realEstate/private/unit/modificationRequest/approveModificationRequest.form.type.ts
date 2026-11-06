
export type ApproveModificationRequestForm = {
    _id: string;                     // Required: Request ID
    stage: string;                   // Required: Approval stage (architect, engineer, ceo)
    decision: string;                // Required: Decision (approved, rejected)
    notes?: string;                  // Optional: Notes from approver
    rejectReasonCode?: "design" | "technical" | "budget" | "other";
    media?: (string | File)[];       // Optional: Kept media IDs plus picked files `onPost` uploads and sends as ids
    materialsPlan?: { item: string; quantity?: number; unit?: string; notes?: string }[];
}