import {DEFAULT_DECIMAL_PLACES, type MoneyInput, percentOfMinor, prorateMinor, toMinor} from "../../core/helpers/money";

/**
 * A unit sale's final price (D35). One implementation for the server, which stores it, and the sale forms' live
 * preview, so the two can never differ by a cent.
 *
 * The unit's list price less the local discount (a percentage, rounded once in the unit currency) is converted to
 * the sale currency with the sale exchange rate; the reservation deposit is always deducted, converted from its own
 * currency with the reservation exchange rate. Each conversion rounds once, to the sale currency's decimals.
 * A rate left out means the two currencies are the same.
 */

export type SalePricingInput = {
    unitPrice: MoneyInput;
    unitDecimals?: number;
    /** Local discount in percent of the list price. */
    discountPercent?: MoneyInput;
    /** Unit currency → sale currency. */
    saleExchangeRate?: MoneyInput;
    saleDecimals?: number;
    /** The reservation's deposit; none when the unit has no reservation. */
    depositAmount?: MoneyInput;
    depositDecimals?: number;
    /** Deposit currency → sale currency. */
    reservationExchangeRate?: MoneyInput;
};

export type SalePricing = {
    /** Minor units of the unit currency. */
    discountMinor: bigint;
    /** The discounted list price in minor units of the sale currency. */
    priceInSaleCurrencyMinor: bigint;
    /** The deposit deducted, in minor units of the sale currency. */
    depositInSaleCurrencyMinor: bigint;
    /** Minor units of the sale currency. */
    finalPriceMinor: bigint;
};

export type SalePricingResult = ({ok: true} & SalePricing) | {ok: false; code: "final_price_negative"};

/** `minor` in a currency with `fromDecimals` places, times `rate`, in minor units of one with `toDecimals`; rounded once. */
function convertMinor(minor: bigint, rate: MoneyInput, fromDecimals: number, toDecimals: number): bigint {
    return prorateMinor(minor, [rate ?? 1, 10 ** toDecimals], 10 ** fromDecimals);
}

export function computeSalePricing(input: SalePricingInput): SalePricingResult {
    const unitDecimals = input.unitDecimals ?? DEFAULT_DECIMAL_PLACES;
    const saleDecimals = input.saleDecimals ?? DEFAULT_DECIMAL_PLACES;
    const depositDecimals = input.depositDecimals ?? DEFAULT_DECIMAL_PLACES;

    const priceMinor = toMinor(input.unitPrice, unitDecimals);
    const discountMinor = percentOfMinor(priceMinor, input.discountPercent ?? 0);
    const priceInSaleCurrencyMinor = convertMinor(priceMinor - discountMinor, input.saleExchangeRate, unitDecimals, saleDecimals);
    const depositInSaleCurrencyMinor = convertMinor(
        toMinor(input.depositAmount, depositDecimals),
        input.reservationExchangeRate,
        depositDecimals,
        saleDecimals,
    );
    const finalPriceMinor = priceInSaleCurrencyMinor - depositInSaleCurrencyMinor;
    if (finalPriceMinor < 0n) return {ok: false, code: "final_price_negative"};
    return {ok: true, discountMinor, priceInSaleCurrencyMinor, depositInSaleCurrencyMinor, finalPriceMinor};
}
