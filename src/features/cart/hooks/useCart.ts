import { useMemo } from 'react';
import { calculateTotals } from '@/lib/cart-calculations';
import { useCartStore } from '@/store/cartStore';

export function useCartTotals(country?: string) {
  const items = useCartStore((state) => state.items);
  return useMemo(() => calculateTotals(items, country), [items, country]);
}

export function useCartCount() {
  return useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );
}
