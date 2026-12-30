import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { LinkButton } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { useCartTotals } from '@/features/cart/hooks/useCart';
import { usePageTitle } from '@/hooks/usePageTitle';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/cart-calculations';
import { formatPrice } from '@/lib/region';
import { useCartStore } from '@/store/cartStore';
import { useCurrencyStore } from '@/store/currencyStore';

export function CartPage() {
  usePageTitle('Your bag');
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totals = useCartTotals();
  const currency = useCurrencyStore((state) => state.currency);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (items.length === 0) {
    return (
      <div className="container-page py-12 sm:py-20">
        <div className="mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Your selection
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Your bag</h1>
        </div>
        <EmptyState
          icon={ShoppingBag}
          title="Your bag is empty"
          description="There is room for something good. Explore the collection and add a considered piece or two."
          action={
            <LinkButton to="/products">
              Explore the collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          }
        />
        <div className="mx-auto mt-10 max-w-lg text-center">
          <p className="text-xs leading-6 text-muted">
            Not sure where to start?{' '}
            <Link to="/products?sort=rating" className="link-underline text-ink">
              Browse our most-loved pieces
            </Link>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
        <Link to="/" className="transition-colors hover:text-ink">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-ink">Bag</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Your selection
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            Your bag{' '}
            <span className="text-muted">
              ({totals.itemCount} {totals.itemCount === 1 ? 'piece' : 'pieces'})
            </span>
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-danger hover:decoration-danger"
        >
          Clear bag
        </button>
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_380px] xl:gap-16">
        <section aria-label="Bag items">
          <div className="rounded-lg border border-line bg-surface">
            <div className="divide-y divide-line px-5 sm:px-6">
              {items.map((item) => (
                <CartLineItem
                  key={item.productId}
                  item={item}
                  onQuantityChange={(quantity) => updateQuantity(item.productId, quantity)}
                  onRemove={() => removeItem(item.productId)}
                />
              ))}
            </div>
            <div className="border-t border-line px-5 py-4 sm:px-6">
              {remaining > 0 ? (
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Truck className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>
                      Add {formatPrice(remaining, currency)} more for{' '}
                      <span className="text-ink">complimentary shipping</span>.
                    </span>
                  </div>
                  <div
                    className="mt-2.5 h-1 overflow-hidden rounded-full bg-stone-100"
                    role="progressbar"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Progress towards free shipping"
                  >
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs font-medium text-success">
                  <Truck className="h-4 w-4" aria-hidden="true" />
                  Complimentary shipping has been applied.
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Continue shopping
            </Link>
            <p className="text-xs text-muted">Prices include all applicable duties.</p>
          </div>
        </section>

        <div className="lg:sticky lg:top-28">
          <OrderSummary totals={totals} currency={currency}>
            <LinkButton to="/checkout" size="lg" className="w-full">
              Proceed to checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-muted">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Secure, encrypted checkout
            </div>
          </OrderSummary>
          <div className="mt-5 rounded-lg border border-line bg-stone-50 p-5">
            <p className="text-xs font-medium text-ink">A note on our returns</p>
            <p className="mt-1.5 text-xs leading-5 text-muted">
              If it is not right for your home, return it unused within 30 days. We will take
              care of the rest.
            </p>
            <Link
              to="/shipping-returns"
              className="mt-2 inline-flex items-center gap-1 py-1 text-xs font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              Read shipping & returns
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

