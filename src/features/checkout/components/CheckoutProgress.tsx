import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CheckoutProgress({ step }: { step: 1 | 2 }) {
  const steps = [
    { number: 1, label: 'Shipping' },
    { number: 2, label: 'Payment' },
  ];

  return (
    <ol className="flex items-center gap-3" aria-label="Checkout progress">
      {steps.map((item, index) => {
        const complete = item.number < step;
        const current = item.number === step;
        return (
          <li key={item.number} className="flex items-center gap-3">
            {index > 0 ? <span className="h-px w-8 bg-line" aria-hidden="true" /> : null}
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-medium',
                  complete && 'border-accent bg-accent text-white',
                  current && 'border-ink bg-ink text-white',
                  !complete && !current && 'border-line bg-surface text-muted',
                )}
                aria-hidden="true"
              >
                {complete ? <Check className="h-3 w-3" /> : item.number}
              </span>
              <span
                className={cn(
                  'text-xs font-medium',
                  current ? 'text-ink' : 'text-muted',
                )}
                aria-current={current ? 'step' : undefined}
              >
                {item.label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
