import type {CurrencySimple} from "../../core/dto/currency.dto";
import type {MediaSimple} from "../../core/dto/media.dto";
import type {SimpleBlankUser} from "../../core/dto/user.dto";
import type {UnitSimple} from "./unit.dto";

export type ReservationBlank = {
    _id: string;
    name?: string;
};

export type ReservationSimple = {
    _id: string;
    name?: string;
    unit?: UnitSimple;
    /** A commission names its reservation by the client (UX-01). */
    client?: SimpleBlankUser;
};

export type ReservationDetail = {
    _id: string;
    name?: string;
    client?: {
        name: string;
        surname: string;
        username: string;
    };
    depositAmount?: string;
    depositCurrency?: CurrencySimple;
    paid?: boolean;
    isActive?: boolean;
    reservationContract?: MediaSimple[];
    additionalDocuments?: MediaSimple[];
};
