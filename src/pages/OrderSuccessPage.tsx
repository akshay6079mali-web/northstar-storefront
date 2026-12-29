import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Mail,
  MapPin,
  PackageCheck,
} from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import { ProductImage } from '@/components/ui/ProductImage';
import { ErrorState } from '@/components/ui/States';
import { useOrder } from '@/features/orders/hooks/useOrders';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getTaxRule } from '@/lib/cart-calculations';
import { formatCurrency, getCurrencyForCountry } from '@/lib/region';
import { formatDate } from '@/lib/utils';

export function OrderSuccessPage() {
  usePageTitle('Order confirmed');
  const { orderId } = useParams<{ orderId: string }>();
  const orderQuery = useOrder(orderId);
  const order = orderQuery.data;
  const orderCurrency = order?.currency ?? getCurrencyForCountry(order?.country ?? '');
  const orderCountry = order?.country || order?.address.country || '';
  const money = (value: number) => formatCurrency(value, orderCurrency);

  if (orderQuery.isLoading) {
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-2xl animate-pulse space-y-4">
          <div className="skeleton mx-auto h-14 w-14 rounded-full" />
          <div className="skeleton mx-auto h-8 w-2/3 rounded" />
          <div className="skeleton mx-auto h-4 w-1/2 rounded" />
          <div className="skeleton mt-8 h-64 rounded-lg" />
        </div>
      </div>
    );
  }

  if (orderQuery.isError || !order) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-lg">
          <ErrorState
            title="We could not find that order"
            message="The order may belong to another account, or the link may be incorrect."
            onRetry={() => void orderQuery.refetch()}
          />
          <div className="mt-5 text-center">
            <LinkButton to="/orders" variant="outline">
              View your orders
            </LinkButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft">
            <CheckCircle2 className="h-7 w-7 text-accent" aria-hidden="true" />
          </div>
          <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            Order confirmed
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
            Thank you, {order.address.fullName.split(' ')[0]}.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
            Your order is in our hands. We sent a confirmation to{' '}
            <span className="text-ink">{order.address.email}</span>.
          </p>
          <p className="mt-4 inline-block rounded border border-line bg-surface px-4 py-2 text-xs">
            Order <span className="font-medium">{order.id}</span> ·{' '}
            {formatDate(order.createdAt)}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-lg border border-line bg-surface">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <h2 className="text-sm font-medium">Order details</h2>
            <span className="rounded bg-accent-soft px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
              {order.status}
            </span>
          </div>

          <ul className="divide-y divide-line px-5 sm:px-6">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center gap-4 py-4">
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
                <div className="flex flex-1 items-center justify-between gap-4">
                  <div>
                    <Link
                      to={`/products/${item.slug}`}
                      className="text-sm font-medium transition-colors hover:text-accent"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">Quantity {item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium tabular-nums">
                    {money(item.price * item.quantity)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 border-t border-line px-5 py-4 text-sm sm:px-6">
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
              <dt className="text-muted">{getTaxRule(orderCountry).label}</dt>
              <dd className="tabular-nums">{money(order.tax)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line pt-3 text-base font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{money(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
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
              {orderCountry}
            </address>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
              {order.paymentMethod === 'card' ? (
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Payment
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {order.paymentMethod === 'card'
                ? 'Simulated card payment — no charge was made.'
                : 'Cash on delivery — pay when your order arrives.'}
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Updates sent to {order.address.email}
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton to="/orders">View your orders</LinkButton>
          <LinkButton to="/products" variant="outline">
            Continue shopping
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>

        <p className="mt-8 text-center text-xs leading-5 text-muted">
          This is a demonstration order. No payment was processed and nothing will be
          shipped.
        </p>
      </div>
    </div>
  );
}
