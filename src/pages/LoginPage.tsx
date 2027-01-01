import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { GoogleSignInButton } from '@/features/auth/components/GoogleSignInButton';
import { useLogin } from '@/features/auth/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getErrorMessage } from '@/lib/errors';
import { safeRedirect } from '@/lib/redirect';
import { useAuthStore } from '@/store/authStore';
import { useUiStore } from '@/store/uiStore';

const loginSchema = z.object({
  email: z.string().trim().min(1, 'Email is required.').email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.').min(6, 'Password must be at least 6 characters.'),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  usePageTitle('Sign in');
  const [searchParams] = useSearchParams();
  const redirect = safeRedirect(searchParams.get('redirect'), '/account');
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const login = useLogin();
  const addToast = useUiStore((state) => state.addToast);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  if (user) return <Navigate to={redirect} replace />;

  async function onSubmit(values: LoginValues) {
    setServerError(null);
    try {
      await login.mutateAsync(values);
      addToast({ title: 'Welcome back', tone: 'success' });
      navigate(redirect, { replace: true });
    } catch (error) {
      setServerError(getErrorMessage(error, 'We could not sign you in. Please try again.'));
    }
  }

  function fillDemoAccount() {
    setValue('email', 'demo@northstar.co', { shouldValidate: true });
    setValue('password', 'demo1234', { shouldValidate: true });
  }

  const isBusy = login.isPending || isSubmitting;

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Sign in to Northstar"
      description="Your bag, orders and details — all where you left them."
      footer={
        <p>
          New to Northstar?{' '}
          <Link
            to={`/register?redirect=${encodeURIComponent(redirect)}`}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
          >
            Create an account
          </Link>
        </p>
      }
    >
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
        <Field id="email" label="Email address" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
        </Field>

        <Field id="password" label="Password" error={errors.password?.message}>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Your password"
              className="pr-11"
              invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'password-error' : undefined}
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

        <Button type="submit" size="lg" className="w-full" disabled={isBusy}>
          {isBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {isBusy ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <div className="mt-6 rounded border border-dashed border-line bg-canvas px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] leading-5 text-muted">
            Demo account: <span className="text-ink">demo@northstar.co</span> /{' '}
            <span className="text-ink">demo1234</span>
          </p>
          <button
            type="button"
            onClick={fillDemoAccount}
            className="text-[11px] font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            Use demo details
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
