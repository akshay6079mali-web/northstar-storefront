import { apiClient } from '@/services/api/apiClient';
import type {
  AuthSession,
  GoogleLoginInput,
  LoginInput,
  RegisterInput,
  User,
} from '@/services/contracts';
import type { AuthService } from '@/services/authService';

export const authServiceHttp: AuthService = {
  // TODO(backend): POST /auth/login
  async login(input: LoginInput) {
    return apiClient.post<AuthSession>('/auth/login', input);
  },

  // TODO(backend): POST /auth/register
  async register(input: RegisterInput) {
    return apiClient.post<AuthSession>('/auth/register', input);
  },

  // TODO(google-oauth): Real flow will obtain the Google ID token in the browser using
  // Google Identity Services (loaded with VITE_GOOGLE_CLIENT_ID), then send it here.
  // The backend verifies the idToken with Google and returns the app's JWT session.
  // Disabled while VITE_USE_MOCK=true.
  // TODO(backend): POST /auth/google
  async loginWithGoogle(input?: GoogleLoginInput) {
    return apiClient.post<AuthSession>('/auth/google', { idToken: input?.idToken ?? '' });
  },

  // TODO(backend): POST /auth/logout
  async logout() {
    await apiClient.post<void>('/auth/logout', {});
  },

  // TODO(backend): GET /auth/me
  async getProfile() {
    return apiClient.get<User>('/auth/me');
  },
};
