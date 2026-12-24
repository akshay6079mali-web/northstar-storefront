import { Link } from 'react-router-dom';
import { Package, ShoppingBag } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/States';
import { OrderCard } from '@/features/orders/components/OrderCard';
import { useOrders } from '@/features/orders/hooks/useOrders';
import { usePageTitle } from '@/hooks/usePageTitle';

export function OrdersPage() {
  usePageTitle('Your orders');
  const orders = useOrders();

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="border-b border-line pb-7">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted">
          <Link to="/account" className="transition-colors hover:text-ink">
            Account
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink">Orders</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Your archive
            </p>
            <h1 className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
              Orders
            </h1>
            <p className="mt-2 text-sm text-muted">
              Every considered piece, in one place.
            </p>
          </div>
          <LinkButton to="/products" variant="outline" size="sm">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Shop the collection
          </LinkButton>
        </div>
      </div>

      <section className="mt-8" aria-label="Order history">
        {orders.isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="rounded-lg border border-line bg-surface p-6">
                <div className="skeleton h-5 w-40 rounded" />
                <div className="mt-5 skeleton h-20 w-full rounded" />
              </div>
            ))}
          </div>
        ) : orders.isError ? (
          <ErrorState
            title="Orders are out of reach"
            message="We could not load your order history. Please try again."
            onRetry={() => void orders.refetch()}
          />
        ) : orders.data?.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No orders yet"
            description="When you make your first order, its details and delivery updates will live here."
            action={<LinkButton to="/products">Start shopping</LinkButton>}
          />
        ) : (
          <div className="space-y-5">
            {orders.data?.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
