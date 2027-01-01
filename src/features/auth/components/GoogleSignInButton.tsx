import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useGoogleLogin } from '@/features/auth/hooks/useAuth';
import { getErrorMessage } from '@/lib/errors';
import { useUiStore } from '@/store/uiStore';

function GoogleLogo() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.09 3.57-5.17 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.44 1.15-4.08 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.63H1.29A12 12 0 0 0 0 12c0 1.94.47 3.77 1.29 5.37l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.98 3.09C6.22 6.87 8.87 4.77 12 4.77Z"
      />
    </svg>
  );
}

export function GoogleSignInButton({
  redirect,
  disabled = false,
}: {
  redirect: string;
  disabled?: boolean;
}) {
  const navigate = useNavigate();
  const googleLogin = useGoogleLogin();
  const addToast = useUiStore((state) => state.addToast);

  async function handleClick() {
    try {
      await googleLogin.mutateAsync();
      addToast({
        title: 'Signed in with Google',
        description: 'Welcome back to Northstar.',
        tone: 'success',
      });
      navigate(redirect, { replace: true });
    } catch (error) {
      addToast({
        title: 'Google sign-in failed',
        description: getErrorMessage(error, 'We could not sign you in with Google. Please try again.'),
        tone: 'error',
      });
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full"
      aria-label="Continue with Google"
      onClick={handleClick}
      isLoading={googleLogin.isPending}
      disabled={disabled}
    >
      {googleLogin.isPending ? null : <GoogleLogo />}
      {googleLogin.isPending ? 'Connecting to Google…' : 'Continue with Google'}
    </Button>
  );
}
