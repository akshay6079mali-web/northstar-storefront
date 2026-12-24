import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { setAuthToken } from '@/services/api/authToken';
import type { AuthSession, User } from '@/services/contracts';

interface AuthState {
  user: User | null;
  token: string | null;
  setSession: (session: AuthSession) => void;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setSession: (session) => {
        setAuthToken(session.token);
        set({ user: session.user, token: session.token });
      },
      setUser: (user) => set({ user }),
      logout: () => {
        setAuthToken(null);
        set({ user: null, token: null });
      },
    }),
    {
      name: 'northstar.auth',
      version: 1,
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
);

useAuthStore.persist.onFinishHydration((state) => setAuthToken(state.token));
setAuthToken(useAuthStore.getState().token);
