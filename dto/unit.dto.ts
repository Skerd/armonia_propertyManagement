import type {CurrencySimple} from "../../core/dto/currency.dto";
import type {FloorSimple} from "./floor.dto";
import type {UnitTypeSimple} from "./unitType.dto";

export type UnitSimple = {
    _id: string;
    name: string;
    unitNumber?: string;
    unitType?: UnitTypeSimple;
};

export type UnitWithFloor = {
    _id: string;
    name: string;
    unitNumber?: string;
    unitType?: UnitTypeSimple;
    floor?: FloorSimple;
};

/** A unit reference the caller may not read: only its id. */
export type UnitRef = {
    _id: string;
};

export type UnitSale = {
    _id: string;
    name: string;
    unitNumber?: string;
    unitType?: UnitTypeSimple;
    floor?: FloorSimple;
    price?: number;
    priceCurrency?: CurrencySimple;
};
