import { describe, expect, it } from 'vitest';
import {
  calculateTotals,
  FREE_SHIPPING_THRESHOLD,
  getTaxRule,
  STANDARD_SHIPPING,
  TAX_RATE,
} from '@/lib/cart-calculations';
import { formatPrice } from '@/lib/price';
import type { CartItem } from '@/services/contracts';

function makeItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    productId: 'p_test',
    slug: 'test-product',
    name: 'Test Product',
    image: '/images/products/arc-table-lamp.jpg',
    price: 1499,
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

  it('calculates subtotal, 18% GST on subtotal + shipping, and total', () => {
    const items = [makeItem({ price: 500, quantity: 2 })];
    const totals = calculateTotals(items);

    expect(totals.subtotal).toBe(1000);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(180);
    expect(totals.total).toBe(1180);
    expect(totals.itemCount).toBe(2);
    expect(totals.tax).toBeCloseTo(1000 * TAX_RATE, 2);
    expect(getTaxRule().label).toBe('GST (18%)');
  });

  it('charges flat ₹99 shipping below the ₹999 threshold', () => {
    const items = [makeItem({ price: 400, quantity: 1 })];
    const totals = calculateTotals(items);

    expect(totals.subtotal).toBe(400);
    expect(totals.shipping).toBe(STANDARD_SHIPPING);
    expect(STANDARD_SHIPPING).toBe(99);
    expect(totals.tax).toBeCloseTo((400 + 99) * 0.18, 2);
    expect(totals.total).toBeCloseTo(400 + 99 + totals.tax, 2);
  });

  it('removes shipping at the free shipping threshold', () => {
    const items = [makeItem({ price: FREE_SHIPPING_THRESHOLD, quantity: 1 })];
    const totals = calculateTotals(items);

    expect(FREE_SHIPPING_THRESHOLD).toBe(999);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBeCloseTo(FREE_SHIPPING_THRESHOLD * 0.18, 2);
    expect(totals.total).toBeCloseTo(FREE_SHIPPING_THRESHOLD * 1.18, 2);
  });

  it('rounds monetary values to two decimals', () => {
    const items = [makeItem({ price: 19.99, quantity: 3 })];
    const totals = calculateTotals(items);

    expect(totals.subtotal).toBe(59.97);
    expect(totals.shipping).toBe(STANDARD_SHIPPING);
    expect(totals.tax).toBeCloseTo((59.97 + STANDARD_SHIPPING) * 0.18, 2);
    expect(totals.total).toBeCloseTo(59.97 + STANDARD_SHIPPING + totals.tax, 2);
  });

  it('counts quantities across multiple lines', () => {
    const totals = calculateTotals([
      makeItem({ productId: 'a', quantity: 2 }),
      makeItem({ productId: 'b', price: 5000, quantity: 3 }),
    ]);

    expect(totals.itemCount).toBe(5);
    expect(totals.subtotal).toBe(17998);
  });
});

describe('formatPrice', () => {
  it('formats plain rupee amounts with the Indian grouping and no decimals', () => {
    expect(formatPrice(18999)).toBe('\u20b918,999');
    expect(formatPrice(123456)).toBe('\u20b91,23,456');
    expect(formatPrice(99)).toBe('\u20b999');
  });
});
