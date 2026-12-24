import { describe, expect, it } from 'vitest';
import {
  calculateTotals,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING,
  TAX_RATE,
} from '@/lib/cart-calculations';
import type { CartItem } from '@/services/contracts';

function makeItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    productId: 'p_test',
    slug: 'test-product',
    name: 'Test Product',
    image: '/images/products/arc-table-lamp.svg',
    price: 25,
    quantity: 1,
    stock: 10,
    ...overrides,
  };
}

describe('calculateTotals', () => {
  it('returns zeroes for an empty bag', () => {
    expect(calculateTotals([])).toEqual({
      subtotal: 0,
      tax: 0,
      shipping: 0,
      total: 0,
      itemCount: 0,
    });
  });

  it('calculates subtotal, tax, shipping and total', () => {
    const items = [makeItem({ price: 20, quantity: 2 })];
    const totals = calculateTotals(items);

    expect(totals.subtotal).toBe(40);
    expect(totals.tax).toBe(3.2);
    expect(totals.shipping).toBe(STANDARD_SHIPPING);
    expect(totals.total).toBe(50.15);
    expect(totals.itemCount).toBe(2);
    expect(totals.tax).toBeCloseTo(40 * TAX_RATE, 2);
  });

  it('removes shipping at the free shipping threshold', () => {
    const items = [makeItem({ price: FREE_SHIPPING_THRESHOLD, quantity: 1 })];
    const totals = calculateTotals(items);

    expect(totals.shipping).toBe(0);
    expect(totals.total).toBeCloseTo(FREE_SHIPPING_THRESHOLD * (1 + TAX_RATE), 2);
  });

  it('rounds monetary values to two decimals', () => {
    const items = [makeItem({ price: 19.99, quantity: 3 })];
    const totals = calculateTotals(items);

    expect(totals.subtotal).toBe(59.97);
    expect(totals.tax).toBe(4.8);
    expect(totals.total).toBe(71.72);
  });

  it('counts quantities across multiple lines', () => {
    const totals = calculateTotals([
      makeItem({ productId: 'a', quantity: 2 }),
      makeItem({ productId: 'b', price: 50, quantity: 3 }),
    ]);

    expect(totals.itemCount).toBe(5);
    expect(totals.subtotal).toBe(200);
  });
});
