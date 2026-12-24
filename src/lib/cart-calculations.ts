import type { CartItem, CartTotals } from '@/services/contracts';

export const TAX_RATE = 0.08;
export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING = 6.95;

export function calculateTotals(items: CartItem[]): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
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
