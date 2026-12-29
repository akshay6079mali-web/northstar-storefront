import { getCountryCode } from '@/lib/region';
import type { CartItem, CartTotals } from '@/services/contracts';

export interface TaxRule {
  rate: number;
  label: string;
  /** When true, shipping is included in the taxable base. */
  taxShipping: boolean;
}

/** Tax rules keyed by ISO country code. Add new countries here to extend. */
export const TAX_RULES: Record<string, TaxRule> = {
  US: { rate: 0.08, label: 'Estimated tax', taxShipping: false },
  IN: { rate: 0.18, label: 'GST (18%)', taxShipping: true },
};

export const DEFAULT_TAX_RULE: TaxRule = {
  rate: 0.08,
  label: 'Estimated tax',
  taxShipping: false,
};

/** US rate kept for backwards compatibility with existing imports. */
export const TAX_RATE = DEFAULT_TAX_RULE.rate;
export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING = 6.95;

export function getTaxRule(country: string): TaxRule {
  return TAX_RULES[getCountryCode(country)] ?? DEFAULT_TAX_RULE;
}

export function calculateTotals(items: CartItem[], country = 'United States'): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const rule = getTaxRule(country);
  const taxableBase = rule.taxShipping ? subtotal + shipping : subtotal;
  const tax = Math.round(taxableBase * rule.rate * 100) / 100;
  const total = Math.round((subtotal + tax + shipping) * 100) / 100;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax,
    shipping,
    total,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}

export function lineTotal(item: CartItem): number {
  return Math.round(item.price * item.quantity * 100) / 100;
}
