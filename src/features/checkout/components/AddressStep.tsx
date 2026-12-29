import type { UseFormReturn } from 'react-hook-form';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select } from '@/components/ui/Field';
import type { CheckoutFormValues } from '@/features/checkout/schemas';
import { INDIAN_STATES } from '@/lib/states';

interface AddressStepProps {
  form: UseFormReturn<CheckoutFormValues>;
  onContinue: () => void;
  isBusy: boolean;
}

export function AddressStep({ form, onContinue, isBusy }: AddressStepProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = form;
  const isIndia = watch('country') === 'India';

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onContinue();
      }}
      noValidate
      className="rounded-lg border border-line bg-surface p-6 sm:p-8"
    >
      <h2 className="text-lg font-medium tracking-[-0.02em]">Contact & delivery</h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        We will use these details to confirm your order and arrange delivery.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
          <Input
            id="fullName"
            autoComplete="name"
            placeholder="Your full name"
            invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
          />
        </Field>

        <Field id="checkout-email" label="Email address" error={errors.email?.message}>
          <Input
            id="checkout-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'checkout-email-error' : undefined}
            {...register('email')}
          />
        </Field>

        <Field id="phone" label="Phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            {...register('phone')}
          />
        </Field>

        <Field
          id="addressLine1"
          label="Street address"
          error={errors.addressLine1?.message}
          className="sm:col-span-2"
        >
          <Input
            id="addressLine1"
            autoComplete="address-line1"
            placeholder="Street address"
            invalid={Boolean(errors.addressLine1)}
            aria-describedby={errors.addressLine1 ? 'addressLine1-error' : undefined}
            {...register('addressLine1')}
          />
        </Field>

        <Field
          id="addressLine2"
          label="Apartment, suite, etc. (optional)"
          error={errors.addressLine2?.message}
          className="sm:col-span-2"
        >
          <Input
            id="addressLine2"
            autoComplete="address-line2"
            placeholder="Apartment, suite, etc."
            invalid={Boolean(errors.addressLine2)}
            {...register('addressLine2')}
          />
        </Field>

        <Field id="city" label="City" error={errors.city?.message}>
          <Input
            id="city"
            autoComplete="address-level2"
            placeholder="City"
            invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? 'city-error' : undefined}
            {...register('city')}
          />
        </Field>

        <Field id="state" label="State / region" error={errors.state?.message}>
          {isIndia ? (
            <Select
              id="state"
              autoComplete="address-level1"
              invalid={Boolean(errors.state)}
              aria-describedby={errors.state ? 'state-error' : undefined}
              {...register('state')}
            >
              <option value="">Select state or union territory</option>
              {INDIAN_STATES.map((state) => (
                <option key={state.code} value={state.code}>
                  {state.name}
                </option>
              ))}
            </Select>
          ) : (
            <Input
              id="state"
              autoComplete="address-level1"
              placeholder="State or region"
              invalid={Boolean(errors.state)}
              aria-describedby={errors.state ? 'state-error' : undefined}
              {...register('state')}
            />
          )}
        </Field>

        <Field id="postalCode" label={isIndia ? 'PIN code' : 'Postal code'} error={errors.postalCode?.message}>
          <Input
            id="postalCode"
            autoComplete="postal-code"
            inputMode={isIndia ? 'numeric' : undefined}
            placeholder={isIndia ? '6-digit PIN code' : 'Postal code'}
            invalid={Boolean(errors.postalCode)}
            aria-describedby={errors.postalCode ? 'postalCode-error' : undefined}
            {...register('postalCode')}
          />
        </Field>

        <Field id="country" label="Country" error={errors.country?.message}>
          <Select
            id="country"
            autoComplete="country-name"
            invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'country-error' : undefined}
            {...register('country')}
          >
            <option value="United States">United States</option>
            <option value="Canada">Canada</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Australia">Australia</option>
            <option value="Germany">Germany</option>
            <option value="India">India</option>
            <option value="France">France</option>
          </Select>
        </Field>
      </div>

      <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p className="text-[11px] leading-5 text-muted">
          Delivery is carbon-neutral. Tracking details arrive by email.
        </p>
        <Button type="submit" size="lg" disabled={isBusy} className="sm:min-w-44">
          Continue to payment
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
