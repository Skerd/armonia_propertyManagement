import type {CompanyBlank} from "../../core/dto/company.dto";
import type {CurrencySimple} from "../../core/dto/currency.dto";
import type {SimpleBlankUser} from "../../core/dto/user.dto";
import type {UnitSimple} from "./unit.dto";

export type SaleBlank = {
    _id: string;
    name: string;
    saleCurrency?: CurrencySimple;
    /** The person a linked record (payment plan, commission) is titled by (UX-01). */
    buyer?: SimpleBlankUser;
    buyerCompany?: CompanyBlank;
};

export type SaleSimple = {
    _id: string;
    name: string;
    finalPrice?: string;
    saleDate?: string;
    unit?: UnitSimple;
    /** A commission names its sale by the buyer (UX-01). */
    buyer?: SimpleBlankUser;
};
