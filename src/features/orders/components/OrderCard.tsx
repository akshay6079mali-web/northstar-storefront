import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ProductImage } from '@/components/ui/ProductImage';
import { getTaxRule } from '@/lib/cart-calculations';
import { formatCurrency, getCurrencyForCountry } from '@/lib/region';
import { formatDate } from '@/lib/utils';
import type { Order } from '@/services/contracts';

const statusTone = {
  processing: 'accent',
  shipped: 'neutral',
  delivered: 'success',
  cancelled: 'danger',
} as const;

export function OrderCard({ order }: { order: Order }) {
  const currency = order.currency ?? getCurrencyForCountry(order.country ?? '');
  const country = order.country || order.address.country;
  const money = (value: number) => formatCurrency(value, currency);

  return (
    <article className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line bg-stone-50/60 px-5 py-4 sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-sm font-medium">Order {order.id}</p>
            <Badge tone={statusTone[order.status]}>{order.status}</Badge>
          </div>
          <p className="mt-1 text-xs text-muted">
            Placed {formatDate(order.createdAt)} &middot; {country}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold tabular-nums">{money(order.total)}</p>
          <p className="mt-1 text-xs text-muted">
            {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
          </p>
        </div>
      </div>

      <div className="px-5 py-5 sm:px-6">
        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li
              key={`${order.id}-${item.productId}`}
              className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
            >
              <Link
                to={`/products/${item.slug}`}
                className="shrink-0 overflow-hidden rounded border border-line bg-stone-100"
              >
                <ProductImage
                  src={item.image}
                  alt=""
                  name={item.name}
                  width={64}
                  height={80}
                  showLabel={false}
                  className="h-20 w-16"
                />
              </Link>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    to={`/products/${item.slug}`}
                    className="line-clamp-2 text-sm font-medium leading-5 transition-colors hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted">
                    Qty {item.quantity} · {money(item.price)}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-medium tabular-nums">
                  {money(item.price * item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <details className="group border-t border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3.5 text-xs font-medium marker:hidden sm:px-6">
          <span>Delivery & totals</span>
          <span className="text-muted transition-transform group-open:rotate-180">⌄</span>
        </summary>
        <div className="grid gap-6 border-t border-line px-5 py-5 sm:grid-cols-2 sm:px-6">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              Delivering to
            </p>
            <address className="mt-2 text-xs not-italic leading-5 text-muted">
              {order.address.fullName}
              <br />
              {order.address.addressLine1}
              {order.address.addressLine2 ? (
                <>
                  <br />
                  {order.address.addressLine2}
                </>
              ) : null}
              <br />
              {order.address.city}, {order.address.state} {order.address.postalCode}
              <br />
              {country}
            </address>
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">{money(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Shipping</dt>
              <dd className="tabular-nums">
                {order.shipping === 0 ? 'Free' : money(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">{getTaxRule(country).label}</dt>
              <dd className="tabular-nums">{money(order.tax)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line pt-2 text-sm font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{money(order.total)}</dd>
            </div>
          </dl>
        </div>
      </details>
    </article>
  );
}
