import { useEffect } from 'react';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { LinkButton } from '@/components/ui/Button';
import { useLockBodyScroll } from '@/hooks/useUi';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/cart-calculations';
import { useCartTotals } from '@/features/cart/hooks/useCart';
import { formatPrice } from '@/lib/region';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useCurrencyStore } from '@/store/currencyStore';

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totals = useCartTotals();
  const currency = useCurrencyStore((state) => state.currency);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeCart();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        className="absolute inset-0 animate-fade-in cursor-default bg-black/35 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-label="Close cart"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md animate-slide-in flex-col bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-base font-medium">
              Your bag
            </h2>
            <span className="text-sm text-muted">({totals.itemCount})</span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            autoFocus
            className="-mr-1 flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-stone-100 hover:text-ink"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-stone-100">
              <ShoppingBag className="h-6 w-6 text-muted" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-medium">Your bag is empty</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              A few well-chosen things are a good place to start.
            </p>
            <LinkButton to="/products" onClick={closeCart} className="mt-6">
              Continue shopping
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-5 py-3.5 sm:px-6">
              {remainingForFreeShipping > 0 ? (
                <p className="text-xs text-muted">
                  Add{' '}
                  <span className="font-medium text-ink">
                    {formatPrice(remainingForFreeShipping, currency)}
                  </span>{' '}
                  more for complimentary shipping.
                </p>
              ) : (
                <p className="text-xs font-medium text-success">
                  You have unlocked complimentary shipping.
                </p>
              )}
              <div
                className="mt-2 h-1 w-full overflow-hidden rounded-full bg-stone-100"
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progress towards free shipping"
              >
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500',
                    progress >= 100 ? 'bg-success' : 'bg-accent',
                  )}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6">
              <div className="divide-y divide-line">
                {items.map((item) => (
                  <CartLineItem
                    key={item.productId}
                    item={item}
                    compact
                    onQuantityChange={(quantity) => updateQuantity(item.productId, quantity)}
                    onRemove={() => removeItem(item.productId)}
                    onNavigate={closeCart}
                  />
                ))}
              </div>
            </div>

            <div className="border-t border-line px-5 py-5 sm:px-6">
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium tabular-nums">{formatPrice(totals.subtotal, currency)}</span>
              </div>
              <p className="mb-4 text-xs leading-5 text-muted">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="grid gap-2.5">
                <LinkButton to="/checkout" onClick={closeCart} size="lg">
                  Checkout
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton
                  to="/cart"
                  variant="outline"
                  size="lg"
                  onClick={closeCart}
                  className="w-full"
                >
                  View bag
                </LinkButton>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

