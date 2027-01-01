import { ApiError } from '@/services/api/apiClient';
import { getAuthToken } from '@/services/api/authToken';
import type { AuthSession, LoginInput, RegisterInput, User } from '@/services/contracts';
import type { AuthService } from '@/services/authService';
import { delay, readStorage, writeStorage } from '@/services/mock/mockUtils';

interface MockUserRecord extends User {
  password: string;
}

const USERS_KEY = 'northstar.mock.users';

const seedUsers: MockUserRecord[] = [
  {
    id: 'user_demo',
    name: 'Alex Morgan',
    email: 'demo@northstar.co',
    password: 'demo1234',
    createdAt: '2026-01-14T10:00:00.000Z',
  },
  {
    id: 'user_google_demo',
    name: 'Demo Google User',
    email: 'google.demo@northstar.co',
    password: '',
    createdAt: '2026-02-01T09:00:00.000Z',
  },
];

function loadUsers(): MockUserRecord[] {
  const users = readStorage<MockUserRecord[]>(USERS_KEY, []);
  if (users.length === 0) {
    writeStorage(USERS_KEY, seedUsers);
    return [...seedUsers];
  }
  return users;
}

function toPublicUser(record: MockUserRecord): User {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
  };
}

function makeToken(userId: string): string {
  return `mock.${userId}.${Date.now()}`;
}

export const authServiceMock: AuthService = {
  async login(input: LoginInput): Promise<AuthSession> {
    await delay(450);
    const users = loadUsers();
    const user = users.find(
      (candidate) => candidate.email.toLowerCase() === input.email.trim().toLowerCase(),
    );

    if (!user || user.password !== input.password) {
      throw new ApiError('The email or password is incorrect.', 401, 'INVALID_CREDENTIALS');
    }

    return { user: toPublicUser(user), token: makeToken(user.id) };
  },

  async register(input: RegisterInput): Promise<AuthSession> {
    await delay(550);
    const users = loadUsers();
    const exists = users.some(
      (candidate) => candidate.email.toLowerCase() === input.email.trim().toLowerCase(),
    );

    if (exists) {
      throw new ApiError('An account with this email already exists.', 409, 'EMAIL_EXISTS');
    }

    const user: MockUserRecord = {
      id: `user_${Math.random().toString(36).slice(2, 10)}`,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      password: input.password,
      createdAt: new Date().toISOString(),
    };

    writeStorage(USERS_KEY, [...users, user]);
    return { user: toPublicUser(user), token: makeToken(user.id) };
  },

  async loginWithGoogle(): Promise<AuthSession> {
    await delay(650);
    const users = loadUsers();
    let user = users.find((candidate) => candidate.id === 'user_google_demo');

    if (!user) {
      user = {
        id: 'user_google_demo',
        name: 'Demo Google User',
        email: 'google.demo@northstar.co',
        password: '',
        createdAt: '2026-02-01T09:00:00.000Z',
      };
      writeStorage(USERS_KEY, [...users, user]);
    }

    return { user: toPublicUser(user), token: makeToken(user.id) };
  },

  async logout(): Promise<void> {
    await delay(150);
  },

  async getProfile(): Promise<User> {
    await delay(250);
    const token = getAuthToken();
    const userId = token?.split('.')[1];
    const user = loadUsers().find((candidate) => candidate.id === userId);

    if (!user) {
      throw new ApiError('Your session has expired. Please sign in again.', 401);
    }

    return toPublicUser(user);
  },
};
