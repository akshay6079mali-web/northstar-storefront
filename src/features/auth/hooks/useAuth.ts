import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services';
import type { LoginInput, RegisterInput } from '@/services/contracts';
import { useAuthStore } from '@/store/authStore';

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: (input: LoginInput) => authService.login(input),
    onSuccess: (session) => setSession(session),
  });
}

export function useRegister() {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: (input: RegisterInput) => authService.register(input),
    onSuccess: (session) => setSession(session),
  });
}

export function useGoogleLogin() {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: () => authService.loginWithGoogle(),
    onSuccess: (session) => setSession(session),
  });
}

export function useLogout() {
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      logout();
      queryClient.clear();
    },
  });
}
