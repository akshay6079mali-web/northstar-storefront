import { z } from 'zod';
import { INDIA_PIN_REGEX, INDIAN_STATE_CODES } from '@/lib/states';

export const checkoutSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter the recipient\u2019s full name.'),
    email: z.string().trim().min(1, 'Email is required.').email('Enter a valid email address.'),
    phone: z
      .string()
      .trim()
      .regex(/^[6-9][0-9]{9}$/, 'Enter a valid 10-digit Indian mobile number starting with 6-9.'),
    addressLine1: z.string().trim().min(3, 'Enter a street address.'),
    addressLine2: z.string().trim().optional(),
    city: z.string().trim().min(2, 'Enter a city.'),
    state: z.string().trim(),
    postalCode: z.string().trim(),
    paymentMethod: z.enum(['card', 'cash-on-delivery']),
    cardName: z.string().trim().optional(),
    cardNumber: z.string().trim().optional(),
    expiry: z.string().trim().optional(),
    cvc: z.string().trim().optional(),
  })
  .superRefine((values, context) => {
    if (!INDIAN_STATE_CODES.includes(values.state)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Select an Indian state or union territory.',
        path: ['state'],
      });
    }
    if (!INDIA_PIN_REGEX.test(values.postalCode)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Enter a valid 6-digit PIN code (first digit 1-9).',
        path: ['postalCode'],
      });
    }

    if (values.paymentMethod !== 'card') return;

    if (!values.cardName || values.cardName.length < 2) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Enter the name on the card.',
        path: ['cardName'],
      });
    }

    const digits = (values.cardNumber ?? '').replace(/\s/g, '');
    if (!/^\d{16}$/.test(digits)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Enter a 16-digit card number.',
        path: ['cardNumber'],
      });
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.expiry ?? '')) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Use MM/YY format.',
        path: ['expiry'],
      });
    }

    if (!/^\d{3,4}$/.test(values.cvc ?? '')) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Enter a 3 or 4 digit CVC.',
        path: ['cvc'],
      });
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const addressFieldNames: (keyof CheckoutFormValues)[] = [
  'fullName',
  'email',
  'phone',
  'addressLine1',
  'addressLine2',
  'city',
  'state',
  'postalCode',
];
