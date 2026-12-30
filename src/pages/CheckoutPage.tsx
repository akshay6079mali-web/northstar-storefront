import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import { AddressStep } from '@/features/checkout/components/AddressStep';
import { CheckoutProgress } from '@/features/checkout/components/CheckoutProgress';
import { CheckoutSummary } from '@/features/checkout/components/CheckoutSummary';
import { PaymentStep } from '@/features/checkout/components/PaymentStep';
import {
  addressFieldNames,
  checkoutSchema,
  type CheckoutFormValues,
} from '@/features/checkout/schemas';
import { useCartTotals } from '@/features/cart/hooks/useCart';
import { usePlaceOrder } from '@/features/orders/hooks/useOrders';
import { LinkButton } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getErrorMessage } from '@/lib/errors';
import {
  convertFromUsd,
  convertTotalsForCountry,
  getCurrencyForCountry,
  getDefaultCountryForCurrency,
} from '@/lib/region';
import type { Address, OrderLine, PaymentDetails, PlaceOrderInput } from '@/services/contracts';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useCurrencyStore } from '@/store/currencyStore';
import { useUiStore } from '@/store/uiStore';

export function CheckoutPage() {
  usePageTitle('Checkout');
  const user = useAuthStore((state) => state.user);
  const selectedCurrency = useCurrencyStore((state) => state.currency);
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const placeOrder = usePlaceOrder();
  const addToast = useUiStore((state) => state.addToast);
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name ?? '',
      email: user?.email ?? '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      country: getDefaultCountryForCurrency(selectedCurrency),
      paymentMethod: 'card',
      cardName: '',
      cardNumber: '',
      expiry: '',
      cvc: '',
    },
    mode: 'onTouched',
  });

  const country = form.watch('country');
  const totals = useCartTotals(country);
  const currency = getCurrencyForCountry(country);
  const orderTotals = convertTotalsForCountry(totals, country);

  // Reset state when the country changes so a stale value is never submitted.
  useEffect(() => {
    form.setValue('state', '', { shouldValidate: false, shouldDirty: false });
  }, [country, form]);

  async function handleContinue() {
    const valid = await form.trigger(addressFieldNames, { shouldFocus: true });
    if (valid) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function buildAddress(values: CheckoutFormValues): Address {
    return {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      addressLine1: values.addressLine1,
      addressLine2: values.addressLine2 || undefined,
      city: values.city,
      state: values.state,
      postalCode: values.postalCode,
      country: values.country,
    };
  }

  async function handlePlaceOrder(values: CheckoutFormValues) {
    setServerError(null);
    const payment: PaymentDetails = {
      method: values.paymentMethod,
      ...(values.paymentMethod === 'card'
        ? {
            cardName: values.cardName,
            cardNumber: values.cardNumber,
            expiry: values.expiry,
            cvc: values.cvc,
          }
        : {}),
    };
    const orderLines: OrderLine[] = items.map((item) => ({
      productId: item.productId,
      name: item.name,
      slug: item.slug,
      image: item.image,
      // Order lines are stored in the order currency, not base USD.
      price: convertFromUsd(item.price, currency),
      quantity: item.quantity,
    }));
    const payload: PlaceOrderInput = {
      items: orderLines,
      address: buildAddress(values),
      payment,
      subtotal: orderTotals.subtotal,
      tax: orderTotals.tax,
      shipping: orderTotals.shipping,
      total: orderTotals.total,
      currency,
      country: values.country,
    };

    try {
      const order = await placeOrder.mutateAsync(payload);
      clearCart();
      addToast({
        title: 'Order placed',
        description: `Order ${order.id} is confirmed.`,
        tone: 'success',
      });
      navigate(`/order-success/${order.id}`, { replace: true });
    } catch (error) {
      setServerError(
        getErrorMessage(error, 'We could not place your order. Please try again.'),
      );
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-page py-12 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <EmptyState
            icon={ShoppingBag}
            title="There is nothing to check out yet"
            description="Add a piece or two to your bag first. We will keep it here while you browse."
            action={
              <LinkButton to="/products">
                Explore the collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/cart"
            className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to bag
          </Link>
          <h1 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Checkout</h1>
        </div>
        <CheckoutProgress step={step} />
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_400px] xl:gap-12">
        <div>
          {step === 1 ? (
            <AddressStep form={form} onContinue={handleContinue} isBusy={form.formState.isSubmitting} />
          ) : (
            <PaymentStep
              form={form}
              address={buildAddress(form.getValues())}
              total={orderTotals.total}
              currency={currency}
              onBack={() => setStep(1)}
              onSubmit={handlePlaceOrder}
              isBusy={form.formState.isSubmitting || placeOrder.isPending}
              serverError={serverError}
            />
          )}

          <div className="mt-6 flex flex-wrap items-center gap-5 text-[11px] text-muted">
            <span className="flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              Carbon-neutral delivery
            </span>
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span>30-day returns</span>
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span>Need help? hello@northstar.co</span>
          </div>
        </div>

        <CheckoutSummary items={items} totals={totals} country={country} />
      </div>
    </div>
  );
}

