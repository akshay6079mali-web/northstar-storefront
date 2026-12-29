import type { UseFormReturn } from 'react-hook-form';
import { ArrowLeft, Banknote, CreditCard, Loader2, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import type { CheckoutFormValues } from '@/features/checkout/schemas';
import type { Address } from '@/services/contracts';
import { formatCurrency } from '@/lib/region';
import { cn } from '@/lib/utils';

interface PaymentStepProps {
  form: UseFormReturn<CheckoutFormValues>;
  address: Address;
  /** Order total already expressed in the selected currency. */
  total: number;
  currency: string;
  onBack: () => void;
  onSubmit: (values: CheckoutFormValues) => void;
  isBusy: boolean;
  serverError: string | null;
}

export function PaymentStep({
  form,
  address,
  total,
  currency,
  onBack,
  onSubmit,
  isBusy,
  serverError,
}: PaymentStepProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;
  const method = watch('paymentMethod');

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-lg border border-line bg-surface p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-medium tracking-[-0.02em]">Delivery details</h2>
          <address className="mt-2 text-xs not-italic leading-5 text-muted">
            {address.fullName} · {address.addressLine1}
            {address.addressLine2 ? `, ${address.addressLine2}` : ''}
            <br />
            {address.city}, {address.state} {address.postalCode}, {address.country}
            <br />
            {address.email} · {address.phone}
          </address>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="shrink-0 text-xs font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
        >
          Edit
        </button>
      </div>

      <div className="mt-7 border-t border-line pt-6">
        <h2 className="text-lg font-medium tracking-[-0.02em]">Payment</h2>
        <p className="mt-1 text-xs leading-5 text-muted">
          This is a secure, simulated payment. No card is charged or stored.
        </p>

        {serverError ? (
          <div
            role="alert"
            className="mt-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-danger"
          >
            {serverError}
          </div>
        ) : null}

        <fieldset className="mt-5">
          <legend className="sr-only">Payment method</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              {
                value: 'card' as const,
                label: 'Credit card',
                description: 'Simulated card payment',
                icon: CreditCard,
              },
              {
                value: 'cash-on-delivery' as const,
                label: 'Cash on delivery',
                description: 'Pay when it arrives',
                icon: Banknote,
              },
            ].map((option) => {
              const Icon = option.icon;
              const selected = method === option.value;
              return (
                <label
                  key={option.value}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded border p-4 transition-colors',
                    selected
                      ? 'border-accent bg-accent-soft'
                      : 'border-line hover:border-stone-300',
                  )}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="h-4 w-4 accent-accent"
                    {...register('paymentMethod')}
                  />
                  <Icon className="h-4 w-4 text-ink" aria-hidden="true" />
                  <span>
                    <span className="block text-xs font-medium text-ink">{option.label}</span>
                    <span className="mt-0.5 block text-[10px] text-muted">
                      {option.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {method === 'card' ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field
              id="cardNumber"
              label="Card number"
              error={errors.cardNumber?.message}
              className="sm:col-span-2"
            >
              <Input
                id="cardNumber"
                autoComplete="cc-number"
                inputMode="numeric"
                placeholder="4242 4242 4242 4242"
                maxLength={19}
                invalid={Boolean(errors.cardNumber)}
                aria-describedby={errors.cardNumber ? 'cardNumber-error' : undefined}
                {...register('cardNumber')}
              />
            </Field>
            <Field
              id="cardName"
              label="Name on card"
              error={errors.cardName?.message}
              className="sm:col-span-2"
            >
              <Input
                id="cardName"
                autoComplete="cc-name"
                placeholder="Name as it appears on the card"
                invalid={Boolean(errors.cardName)}
                aria-describedby={errors.cardName ? 'cardName-error' : undefined}
                {...register('cardName')}
              />
            </Field>
            <Field id="expiry" label="Expiry" error={errors.expiry?.message}>
              <Input
                id="expiry"
                autoComplete="cc-exp"
                inputMode="numeric"
                placeholder="MM/YY"
                maxLength={5}
                invalid={Boolean(errors.expiry)}
                aria-describedby={errors.expiry ? 'expiry-error' : undefined}
                {...register('expiry')}
              />
            </Field>
            <Field id="cvc" label="CVC" error={errors.cvc?.message}>
              <Input
                id="cvc"
                autoComplete="cc-csc"
                inputMode="numeric"
                placeholder="123"
                maxLength={4}
                invalid={Boolean(errors.cvc)}
                aria-describedby={errors.cvc ? 'cvc-error' : undefined}
                {...register('cvc')}
              />
            </Field>
            <p className="flex items-center gap-1.5 text-[10px] text-muted sm:col-span-2">
              <LockKeyhole className="h-3 w-3" aria-hidden="true" />
              Demo only — please do not enter a real card number.
            </p>
          </div>
        ) : (
          <div className="mt-5 rounded border border-line bg-canvas px-4 py-3 text-xs leading-5 text-muted">
            Pay in cash when your order is delivered. We will email you a reminder before
            delivery day.
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-11 items-center justify-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to shipping
        </button>
        <Button type="submit" size="lg" disabled={isBusy} className="sm:min-w-48">
          {isBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {isBusy ? 'Placing order…' : `Place order · ${formatCurrency(total, currency)}`}
        </Button>
      </div>
    </form>
  );
}
