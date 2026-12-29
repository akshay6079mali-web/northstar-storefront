import { OrderSummary } from '@/components/cart/OrderSummary';
import { ProductImage } from '@/components/ui/ProductImage';
import { formatPrice } from '@/lib/region';
import type { CartItem, CartTotals } from '@/services/contracts';

interface CheckoutSummaryProps {
  items: CartItem[];
  totals: CartTotals;
  country: string;
}

export function CheckoutSummary({ items, totals, country }: CheckoutSummaryProps) {
  return (
    <aside className="space-y-4 lg:sticky lg:top-28" aria-label="Order review">
      <div className="rounded-lg border border-line bg-surface p-6">
        <h2 className="text-base font-medium">In your bag</h2>
        <ul className="mt-4 divide-y divide-line">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-3 py-3 first:pt-0 last:pb-0">
              <div className="relative shrink-0 overflow-hidden rounded border border-line bg-stone-100">
                <ProductImage
                  src={item.image}
                  alt=""
                  name={item.name}
                  width={56}
                  height={70}
                  showLabel={false}
                  className="h-[70px] w-14"
                />
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[9px] font-medium text-white">
                  {item.quantity}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                <div>
                  <p className="line-clamp-2 text-xs font-medium leading-5">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    {formatPrice(item.price, country)} each
                  </p>
                </div>
                <p className="shrink-0 text-xs font-medium tabular-nums">
                  {formatPrice(item.price * item.quantity, country)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <OrderSummary totals={totals} country={country} />
      <div className="rounded-lg border border-dashed border-line bg-sand/60 p-4 text-[11px] leading-5 text-muted">
        This demo storefront simulates the complete order flow. No payment will be taken.
      </div>
    </aside>
  );
}
