import { beforeEach, describe, expect, it } from 'vitest';
import type { Product } from '@/services/contracts';
import { useCartStore } from '@/store/cartStore';

const product: Product = {
  id: 'p_arc-lamp',
  slug: 'arc-table-lamp',
  name: 'Arc Table Lamp',
  categorySlug: 'lighting',
  price: 89,
  compareAtPrice: 110,
  discount: 19,
  rating: 4.8,
  reviewCount: 124,
  stock: 3,
  images: ['/images/products/arc-table-lamp.svg'],
  description: 'A softly curved table lamp.',
  highlights: ['Dimmable'],
  isNew: true,
  isFeatured: true,
  createdAt: '2026-11-18T09:00:00.000Z',
};

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isOpen: false });
    window.localStorage.clear();
  });

  it('adds a product to the bag with a snapshot of its price', () => {
    useCartStore.getState().addItem(product, 2);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      productId: product.id,
      price: product.price,
      quantity: 2,
    });
  });

  it('increments an existing line instead of duplicating it', () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().addItem(product, 1);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0]?.quantity).toBe(2);
  });

  it('never adds more than available stock', () => {
    useCartStore.getState().addItem(product, 5);
    expect(useCartStore.getState().items[0]?.quantity).toBe(3);
  });

  it('updates quantity within stock bounds', () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().updateQuantity(product.id, 99);
    expect(useCartStore.getState().items[0]?.quantity).toBe(3);

    useCartStore.getState().updateQuantity(product.id, 0);
    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });

  it('removes a line and can clear the whole bag', () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().removeItem(product.id);
    expect(useCartStore.getState().items).toHaveLength(0);

    useCartStore.getState().addItem(product, 2);
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('opens and closes the mini cart', () => {
    useCartStore.getState().openCart();
    expect(useCartStore.getState().isOpen).toBe(true);

    useCartStore.getState().closeCart();
    expect(useCartStore.getState().isOpen).toBe(false);

    useCartStore.getState().toggleCart();
    expect(useCartStore.getState().isOpen).toBe(true);
  });
});
