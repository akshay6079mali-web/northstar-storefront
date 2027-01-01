import type {
  AuthSession,
  GoogleLoginInput,
  LoginInput,
  RegisterInput,
  User,
} from '@/services/contracts';

export interface AuthService {
  login(input: LoginInput): Promise<AuthSession>;
  register(input: RegisterInput): Promise<AuthSession>;
  loginWithGoogle(input?: GoogleLoginInput): Promise<AuthSession>;
  logout(): Promise<void>;
  getProfile(): Promise<User>;
}
