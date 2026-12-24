import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  LogOut,
  Mail,
  Package,
  ShoppingBag,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { Button, LinkButton } from '@/components/ui/Button';
import { useLogout } from '@/features/auth/hooks/useAuth';
import { useOrders } from '@/features/orders/hooks/useOrders';
import { usePageTitle } from '@/hooks/usePageTitle';
import { formatDate } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { useUiStore } from '@/store/uiStore';

export function AccountPage() {
  usePageTitle('Your account');
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();
  const orders = useOrders();
  const addToast = useUiStore((state) => state.addToast);
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  if (!user) return null;

  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout.mutateAsync();
      addToast({ title: 'Signed out', description: 'See you again soon.', tone: 'info' });
      navigate('/', { replace: true });
    } finally {
      setLoggingOut(false);
    }
  }

  const orderCount = orders.data?.length ?? 0;

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="border-b border-line pb-7">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          Your space
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Account</h1>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <section aria-label="Account overview" className="space-y-5">
          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-xl font-medium text-accent">
                {initials}
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-medium">{user.name}</h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {user.email}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Member since {formatDate(user.createdAt)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              to="/orders"
              className="group rounded-lg border border-line bg-surface p-6 transition-colors hover:border-ink"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100">
                  <Package className="h-4 w-4 text-ink" aria-hidden="true" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-base font-medium">Your orders</h2>
              <p className="mt-1 text-xs leading-5 text-muted">
                {orders.isLoading
                  ? 'Loading order history…'
                  : orderCount === 0
                    ? 'No orders yet — your first one starts here.'
                    : `${orderCount} ${orderCount === 1 ? 'order' : 'orders'}, safely archived.`}
              </p>
            </Link>

            <Link
              to="/cart"
              className="group rounded-lg border border-line bg-surface p-6 transition-colors hover:border-ink"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100">
                  <ShoppingBag className="h-4 w-4 text-ink" aria-hidden="true" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-base font-medium">Your bag</h2>
              <p className="mt-1 text-xs leading-5 text-muted">
                Pick up where you left off and review your selection.
              </p>
            </Link>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-base font-medium">Account details</h2>
            <dl className="mt-5 grid gap-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted">Full name</dt>
                <dd className="mt-1 border-b border-line pb-2">{user.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Email address</dt>
                <dd className="mt-1 border-b border-line pb-2">{user.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Member since</dt>
                <dd className="mt-1 border-b border-line pb-2">{formatDate(user.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Account status</dt>
                <dd className="mt-1 flex items-center gap-1.5 border-b border-line pb-2 text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  Active
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-[11px] leading-5 text-muted">
              This is a demo account. Profile editing is not connected to a backend yet.
            </p>
          </div>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <div className="rounded-lg border border-line bg-sand p-6">
            <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-base font-medium">A little more considered</h2>
            <p className="mt-2 text-xs leading-5 text-muted">
              Your account keeps your orders and details in one quiet place. New pieces
              arrive slowly, and only when they are ready.
            </p>
            <LinkButton to="/products" variant="outline" size="sm" className="mt-4 bg-surface">
              Browse new arrivals
            </LinkButton>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Quick links
            </h2>
            <nav className="mt-4 space-y-3">
              <Link to="/orders" className="flex items-center gap-2 text-sm text-ink hover:text-accent">
                <Package className="h-4 w-4" aria-hidden="true" />
                Order history
              </Link>
              <Link to="/shipping-returns" className="flex items-center gap-2 text-sm text-ink hover:text-accent">
                <UserRound className="h-4 w-4" aria-hidden="true" />
                Shipping & returns
              </Link>
              <a href="mailto:hello@northstar.co" className="flex items-center gap-2 text-sm text-ink hover:text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact support
              </a>
            </nav>
            <div className="mt-6 border-t border-line pt-5">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start px-0 text-muted hover:bg-transparent hover:text-danger"
                onClick={() => void handleLogout()}
                disabled={loggingOut}
                isLoading={loggingOut}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
