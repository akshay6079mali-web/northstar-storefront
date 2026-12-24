import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { clamp } from '@/lib/utils';
import type { CartItem, Product } from '@/services/contracts';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.productId === product.id);
          const nextQuantity = clamp(
            (existing?.quantity ?? 0) + quantity,
            1,
            Math.max(1, product.stock),
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: nextQuantity }
                  : item,
              ),
            };
          }

          const line: CartItem = {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.image ?? product.images[0] ?? '',
            price: product.price,
            quantity: nextQuantity,
            stock: product.stock,
          };

          return { items: [...state.items, line] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.productId === productId
                ? { ...item, quantity: clamp(quantity, 1, Math.max(1, item.stock)) }
                : item,
            )
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: 'northstar.cart',
      version: 1,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
