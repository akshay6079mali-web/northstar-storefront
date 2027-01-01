import type { ReactNode } from 'react';
import { getTaxRule } from '@/lib/cart-calculations';
import { formatPrice } from '@/lib/price';
import { cn } from '@/lib/utils';
import type { CartTotals } from '@/services/contracts';

interface OrderSummaryProps {
  totals: CartTotals;
  children?: ReactNode;
  className?: string;
  showTitle?: boolean;
}

export function OrderSummary({
  totals,
  children,
  className,
  showTitle = true,
}: OrderSummaryProps) {
  const displayTotals = totals;
  const taxLabel = getTaxRule().label;
  const money = (value: number) => formatPrice(value);

  return (
    <aside
      className={cn('rounded-lg border border-line bg-surface p-6', className)}
      aria-label="Order summary"
    >
      {showTitle ? <h2 className="mb-5 text-base font-medium">Order summary</h2> : null}
      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-medium tabular-nums">{money(displayTotals.subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Shipping</dt>
          <dd className="font-medium tabular-nums">
            {displayTotals.shipping === 0 ? 'Free' : money(displayTotals.shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">{taxLabel}</dt>
          <dd className="font-medium tabular-nums">{money(displayTotals.tax)}</dd>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4 text-base">
          <dt className="font-medium">Total</dt>
          <dd className="text-lg font-semibold tabular-nums">{money(displayTotals.total)}</dd>
        </div>
      </dl>
      {children ? <div className="mt-6">{children}</div> : null}
      <p className="mt-4 text-center text-[11px] leading-5 text-muted">
        Taxes and shipping are calculated at checkout. This is a demo storefront.
      </p>
    </aside>
  );
}
