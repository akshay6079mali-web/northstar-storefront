import { describe, expect, it } from 'vitest';
import {
  calculateTotals,
  FREE_SHIPPING_THRESHOLD,
  getTaxRule,
  STANDARD_SHIPPING,
  TAX_RATE,
} from '@/lib/cart-calculations';
import {
  convertFromUsd,
  convertTotalsForCountry,
  formatCurrency,
  formatPrice,
  getCurrencyForCountry,
  USD_TO_INR,
} from '@/lib/region';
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

  it('calculates 18% India GST on subtotal when shipping is free', () => {
    const items = [makeItem({ price: 89, quantity: 1 })];
    const totals = calculateTotals(items, 'India');

    expect(totals.subtotal).toBe(89);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(16.02);
    expect(totals.total).toBe(105.02);
    expect(getTaxRule('India').label).toBe('GST (18%)');
  });

  it('includes shipping in the India GST base when shipping is charged', () => {
    const items = [makeItem({ price: 20, quantity: 2 })];
    const totals = calculateTotals(items, 'India');

    expect(totals.shipping).toBe(STANDARD_SHIPPING);
    expect(totals.tax).toBeCloseTo((40 + STANDARD_SHIPPING) * 0.18, 2);
    expect(totals.total).toBeCloseTo(40 + STANDARD_SHIPPING + totals.tax, 2);
  });

  it('keeps existing tax rules for other countries', () => {
    const items = [makeItem({ price: 20, quantity: 2 })];
    expect(calculateTotals(items, 'Canada')).toEqual(calculateTotals(items, 'United States'));
  });
});

describe('region helpers', () => {
  it('returns INR for India and USD for every other country', () => {
    expect(getCurrencyForCountry('India')).toBe('INR');
    expect(getCurrencyForCountry('United States')).toBe('USD');
    expect(getCurrencyForCountry('Germany')).toBe('USD');
    expect(getCurrencyForCountry('Canada')).toBe('USD');
  });

  it('converts USD to INR at the single shared rate', () => {
    expect(USD_TO_INR).toBe(85);
    expect(convertFromUsd(10, 'INR')).toBe(850);
    expect(convertFromUsd(10, 'USD')).toBe(10);
  });

  it('formats Indian prices with the rupee symbol and Indian grouping', () => {
    expect(formatPrice(89, 'India')).toBe('\u20b97,565.00');
    expect(formatPrice(123456 / 85, 'India')).toBe('\u20b91,23,456.00');
    expect(formatCurrency(7565, 'INR')).toBe('\u20b97,565.00');
  });

  it('formats USD prices unchanged for other countries', () => {
    expect(formatPrice(89, 'United States')).toBe('$89.00');
    expect(formatPrice(89, 'France')).toBe('$89.00');
  });

  it('converts cart totals into order currency with consistent totals', () => {
    const totals = {
      subtotal: 40,
      tax: 8.45,
      shipping: 6.95,
      total: 55.4,
      itemCount: 2,
    };
    const converted = convertTotalsForCountry(totals, 'India');

    expect(converted.subtotal).toBe(3400);
    expect(converted.shipping).toBe(590.75);
    expect(converted.tax).toBe(718.25);
    expect(converted.total).toBe(4709);
    expect(convertTotalsForCountry(totals, 'United States')).toEqual(totals);
  });
});
