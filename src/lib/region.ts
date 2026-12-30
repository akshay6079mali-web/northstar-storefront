import type { CartTotals } from '@/services/contracts';

export type Currency = 'USD' | 'INR';

/**
 * Demo conversion rate. A real backend should return prices (or a live FX rate)
 * in the shopper's currency so this constant can be replaced later.
 */
export const USD_TO_INR = 85;

const COUNTRY_CODES: Record<string, string> = {
  'United States': 'US',
  Canada: 'CA',
  'United Kingdom': 'GB',
  Australia: 'AU',
  Germany: 'DE',
  India: 'IN',
  France: 'FR',
};

const DEFAULT_COUNTRY_CODE = 'US';

export function getCountryCode(country: string): string {
  return COUNTRY_CODES[country.trim()] ?? DEFAULT_COUNTRY_CODE;
}

const CURRENCY_BY_COUNTRY_CODE: Record<string, Currency> = {
  IN: 'INR',
};

export function getCurrencyForCountry(country: string): Currency {
  return CURRENCY_BY_COUNTRY_CODE[getCountryCode(country)] ?? 'USD';
}

/** Default checkout country for a globally selected display currency. */
export function getDefaultCountryForCurrency(currency: Currency): string {
  return currency === 'INR' ? 'India' : 'United States';
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Converts an amount stored in base USD into the target currency. */
export function convertFromUsd(amountUsd: number, currency: Currency): number {
  if (currency === 'INR') return roundMoney(amountUsd * USD_TO_INR);
  return roundMoney(amountUsd);
}

export function formatCurrency(amount: number, currency: Currency | string): string {
  const resolved: Currency = currency === 'INR' ? 'INR' : 'USD';
  return new Intl.NumberFormat(resolved === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency: resolved,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats a price that is stored in base USD for the selected country or
 * display currency. Pass a country name (checkout) or 'USD' / 'INR' directly.
 */
export function formatPrice(amountUsd: number, countryOrCurrency: string): string {
  const currency: Currency =
    countryOrCurrency === 'USD' || countryOrCurrency === 'INR'
      ? countryOrCurrency
      : getCurrencyForCountry(countryOrCurrency);
  return formatCurrency(convertFromUsd(amountUsd, currency), currency);
}

/** Converts USD-based cart totals into the selected display currency. */
export function convertTotalsForCurrency(
  totals: CartTotals,
  currency: Currency,
): CartTotals {
  if (currency === 'USD') return totals;
  const subtotal = convertFromUsd(totals.subtotal, currency);
  const tax = convertFromUsd(totals.tax, currency);
  const shipping = convertFromUsd(totals.shipping, currency);
  return {
    subtotal,
    tax,
    shipping,
    total: roundMoney(subtotal + tax + shipping),
    itemCount: totals.itemCount,
  };
}

/**
 * Converts USD-based cart totals into the order currency for the country.
 * Each component is rounded in the order currency and the total is rebuilt
 * from those components so the stored order always adds up.
 */
export function convertTotalsForCountry(totals: CartTotals, country: string): CartTotals {
  const currency = getCurrencyForCountry(country);
  return convertTotalsForCurrency(totals, currency);
}
