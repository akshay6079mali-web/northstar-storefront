import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { GoogleSignInButton } from '@/features/auth/components/GoogleSignInButton';
import { useRegister } from '@/features/auth/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getErrorMessage } from '@/lib/errors';
import { safeRedirect } from '@/lib/redirect';
import { useAuthStore } from '@/store/authStore';
import { useUiStore } from '@/store/uiStore';

const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'Please enter your name.'),
    email: z.string().trim().min(1, 'Email is required.').email('Enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Use at least 8 characters.')
      .regex(/[A-Za-z]/, 'Include at least one letter.')
      .regex(/\d/, 'Include at least one number.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

type RegisterValues = z.infer<typeof registerSchema>;

const perks = ['Early access to new pieces', 'Order history in one place', 'A quieter kind of email'];

export function RegisterPage() {
  usePageTitle('Create account');
  const [searchParams] = useSearchParams();
  const redirect = safeRedirect(searchParams.get('redirect'), '/account');
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const addToast = useUiStore((state) => state.addToast);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  if (user) return <Navigate to={redirect} replace />;

  async function onSubmit(values: RegisterValues) {
    setServerError(null);
    try {
      await registerMutation.mutateAsync({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      addToast({
        title: 'Your account is ready',
        description: 'Welcome to Northstar.',
        tone: 'success',
      });
      navigate(redirect, { replace: true });
    } catch (error) {
      setServerError(getErrorMessage(error, 'We could not create your account. Please try again.'));
    }
  }

  const isBusy = registerMutation.isPending || isSubmitting;

  return (
    <AuthLayout
      eyebrow="Join the house"
      title="Create an account"
      description="A simple place to keep your orders, details and favourite things."
      footer={
        <p>
          Already have an account?{' '}
          <Link
            to={`/login?redirect=${encodeURIComponent(redirect)}`}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <ul className="mb-7 space-y-2">
        {perks.map((perk) => (
          <li key={perk} className="flex items-center gap-2 text-xs text-muted">
            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {perk}
          </li>
        ))}
      </ul>

      {serverError ? (
        <div
          role="alert"
          className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-danger"
        >
          {serverError}
        </div>
      ) : null}

      <GoogleSignInButton redirect={redirect} disabled={isSubmitting} />

      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[11px] uppercase tracking-[0.14em] text-muted">or</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field id="name" label="Full name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your name"
            invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
        </Field>

        <Field id="register-email" label="Email address" error={errors.email?.message}>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            {...register('email')}
          />
        </Field>

        <Field
          id="register-password"
          label="Password"
          error={errors.password?.message}
          hint="At least 8 characters, with a letter and a number."
        >
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a password"
              className="pr-11"
              invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? 'register-password-error' : 'register-password-hint'
              }
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </Field>

        <Field
          id="confirm-password"
          label="Confirm password"
          error={errors.confirmPassword?.message}
        >
          <Input
            id="confirm-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repeat your password"
            invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
            {...register('confirmPassword')}
          />
        </Field>

        <Button type="submit" size="lg" className="w-full" disabled={isBusy}>
          {isBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {isBusy ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthLayout>
  );
}
