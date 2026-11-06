import z from "zod";
import {isObjectIdZod, isEnumZod} from "../../../../../../core/helpers/zodBuilder";

const RESERVATION_CLIENT_EMAIL_ACTIONS = [
    "remind_3d",
    "remind_1d",
    "remind_today",
    "remind_remaining_days",
    "send_expired",
    "send_confirmation",
] as const;

export function manualReservationClientEmailFormSchema(
    languageCode: string | undefined,
    _form?: unknown,
    _sanitizedWriteFields?: unknown,
    _sanitizedReadFields?: unknown
) {
    const lang = languageCode ?? "en-US";
    return z.object({
        _id: isObjectIdZod("_id", lang),
        action: isEnumZod("action", RESERVATION_CLIENT_EMAIL_ACTIONS, RESERVATION_CLIENT_EMAIL_ACTIONS.join(", "), lang),
    });
}
