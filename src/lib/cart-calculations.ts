import type { CartItem, CartTotals } from '@/services/contracts';

export interface TaxRule {
  rate: number;
  label: string;
  /** When true, shipping is included in the taxable base. */
  taxShipping: boolean;
}

export const GST_RATE = 0.18;

export const TAX_RULE: TaxRule = {
  rate: GST_RATE,
  label: 'GST (18%)',
  taxShipping: true,
};

export const TAX_RATE = TAX_RULE.rate;
export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING = 99;

export function getTaxRule(): TaxRule {
  return TAX_RULE;
}

export function calculateTotals(items: CartItem[]): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const rule = getTaxRule();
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
