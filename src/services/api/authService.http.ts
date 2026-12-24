import { apiClient } from '@/services/api/apiClient';
import type {
  AuthSession,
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

  // TODO(backend): POST /auth/logout
  async logout() {
    await apiClient.post<void>('/auth/logout', {});
  },

  // TODO(backend): GET /auth/me
  async getProfile() {
    return apiClient.get<User>('/auth/me');
  },
};
