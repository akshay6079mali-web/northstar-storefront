import type { Currency } from '@/lib/region';
import { useCurrencyStore } from '@/store/currencyStore';

export function CurrencySelector() {
  const currency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(event) => setCurrency(event.target.value as Currency)}
        aria-label="Currency"
        className="h-9 cursor-pointer rounded-full border border-line bg-surface pl-3 pr-7 text-xs font-medium text-ink transition-colors hover:border-stone-300 focus:border-accent focus:outline-none"
      >
        <option value="USD">USD $</option>
        <option value="INR">INR ₹</option>
      </select>
    </label>
  );
}
