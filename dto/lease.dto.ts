import type {SimpleBlankUser} from "../../core/dto/user.dto";

export type LeaseSimple = {
    _id: string;
    name: string;
    status?: string;
    /** The person a linked record (rental payment) is titled by (UX-01, D151). */
    tenant?: SimpleBlankUser;
};
