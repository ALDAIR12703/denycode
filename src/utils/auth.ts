import { api } from './api';
import type { User, UserProgress } from '../types';

// Local user storage key
const LOCAL_USERS_KEY = 'codelearn_local_users';
const CURRENT_USER_KEY = 'codelearn_current_user';

type StoredUser = User & {
  password?: string;
};

// Generate a simple ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Get local users
const getDefaultProgress = (): UserProgress => ({
  currentModule: 'logic',
  currentLesson: 'logic-1',
  completedExercises: [],
  totalScore: 0,
});

const getLocalUsers = (): Record<string, StoredUser> => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '{}');
  } catch {
    return {};
  }
};

// Save local users
const saveLocalUsers = (users: Record<string, StoredUser>) => {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
};

const normalizeUser = (userData: Partial<User> & { name: string; email: string; id: string | number }): User => ({
  id: String(userData.id),
  name: userData.name,
  email: userData.email,
  progress: {
    ...getDefaultProgress(),
    ...userData.progress,
    completedExercises: userData.progress?.completedExercises ?? [],
  },
  completedLessons: userData.completedLessons ?? [],
  unlockedFeatures: userData.unlockedFeatures ?? ['game'],
});

const persistUserRecord = (user: User) => {
  const users = getLocalUsers();
  users[user.email] = {
    ...(users[user.email] ?? {}),
    ...user,
  };

  saveLocalUsers(users);
};

type AuthApiUser = {
  id: string | number;
  name: string;
  email: string;
};

type AuthResponse = {
  user: AuthApiUser;
  token: string;
};

type AuthUsersResponse = {
  users: AuthApiUser[];
};

const buildUserFromApi = (apiUser: AuthApiUser): User => {
  const localUsers = getLocalUsers();
  const localRecord = localUsers[apiUser.email];

  return normalizeUser({
    id: apiUser.id,
    name: apiUser.name,
    email: apiUser.email,
    progress: localRecord?.progress,
    completedLessons: localRecord?.completedLessons,
    unlockedFeatures: localRecord?.unlockedFeatures,
  });
};

const buildUsersFromApi = (apiUsers: AuthApiUser[]): User[] => apiUsers.map((apiUser) => buildUserFromApi(apiUser));

const persistUserRecords = (users: User[]) => {
  const localUsers = getLocalUsers();

  for (const user of users) {
    localUsers[user.email] = {
      ...(localUsers[user.email] ?? {}),
      ...user,
    };
  }

  saveLocalUsers(localUsers);
};

const extractErrorMessage = async (response: Response) => {
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const data = await response.json().catch(() => null);
    return (
      data?.error ||
      data?.message ||
      data?.details ||
      (Array.isArray(data?.errors)
        ? data.errors.map((error: any) => error.msg || error.message || String(error)).join('; ')
        : null) ||
      `Erro ${response.status}`
    );
  }

  const text = await response.text().catch(() => '');
  return text || `Erro ${response.status}`;
};

const requestAuth = async (path: string, body?: unknown, token?: string) => {
  try {
    const response = await fetch(`${api.baseUrl}${path}`, {
      method: body ? 'POST' : 'GET',
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(await extractErrorMessage(response));
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null;
    }

    return response.json();
  } catch (error: any) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error('Nao foi possivel conectar ao servidor.');
  }
};

const persistAuthenticatedUser = (user: User, token: string) => {
  api.setToken(token);
  persistUserRecord(user);
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

export const authUtils = {
  async login(email: string, password: string): Promise<User | null> {
    const data = (await requestAuth('/api/auth/login', { email, password })) as AuthResponse | null;
    if (!data?.user || !data.token) {
      throw new Error('Nao foi possivel autenticar no servidor.');
    }

    const user = buildUserFromApi(data.user);
    persistAuthenticatedUser(user, data.token);
    await authUtils.syncUsersFromBackend();
    return user;
  },

  async register(name: string, email: string, password: string): Promise<User | null> {
    const data = (await requestAuth('/api/auth/register', { name, email, password })) as AuthResponse | null;
    if (!data?.user || !data.token) {
      throw new Error('Nao foi possivel criar a conta no servidor.');
    }

    const user = buildUserFromApi(data.user);
    persistAuthenticatedUser(user, data.token);
    await authUtils.syncUsersFromBackend();
    return user;
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(CURRENT_USER_KEY);

    if (!userStr) {
      return null;
    }

    try {
      return normalizeUser(JSON.parse(userStr));
    } catch {
      return null;
    }
  },

  getAllUsers(): User[] {
    const users = getLocalUsers();
    return Object.values(users).map((userData) => normalizeUser(userData));
  },

  async syncUsersFromBackend(): Promise<User[]> {
    const token = localStorage.getItem('codelearn_token');
    if (!token) {
      return authUtils.getAllUsers();
    }

    const data = (await requestAuth('/api/auth/users', undefined, token)) as AuthUsersResponse | null;
    const users = buildUsersFromApi(data?.users ?? []);
    persistUserRecords(users);
    return authUtils.getAllUsers();
  },

  async restoreSession(): Promise<User | null> {
    const currentUser = authUtils.getCurrentUser();
    if (currentUser) {
      persistUserRecord(currentUser);
      try {
        await authUtils.syncUsersFromBackend();
      } catch {
        // Mantem a sessao local mesmo que a sincronizacao social falhe.
      }
      return currentUser;
    }

    const token = localStorage.getItem('codelearn_token');
    if (!token) {
      return null;
    }

    try {
      const data = (await requestAuth('/api/me', undefined, token)) as { user?: AuthApiUser } | null;
      if (!data?.user) {
        return null;
      }

      const user = buildUserFromApi(data.user);
      persistAuthenticatedUser(user, token);
      try {
        await authUtils.syncUsersFromBackend();
      } catch {
        // Mantem a sessao local mesmo que a sincronizacao social falhe.
      }
      return user;
    } catch {
      authUtils.logout();
      return null;
    }
  },

  logout() {
    api.clearToken();
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem('codelearn_token');
  },

  updateUserProgress(userId: string, progress: Partial<UserProgress>) {
    const currentUser = authUtils.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      const updatedUser: User = {
        ...currentUser,
        progress: {
          ...currentUser.progress,
          ...progress,
          completedExercises: progress.completedExercises ?? currentUser.progress.completedExercises,
        },
      };
      persistUserRecord(updatedUser);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
      return updatedUser;
    }

    return null;
  },

  updateCurrentUser(userId: string, updates: Partial<User> & { progress?: Partial<UserProgress> }) {
    const currentUser = authUtils.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      const updatedUser: User = {
        ...currentUser,
        ...updates,
        progress: {
          ...currentUser.progress,
          ...updates.progress,
          completedExercises: updates.progress?.completedExercises ?? currentUser.progress.completedExercises,
        },
        completedLessons: updates.completedLessons ?? currentUser.completedLessons,
        unlockedFeatures: updates.unlockedFeatures ?? currentUser.unlockedFeatures,
      };

      persistUserRecord(updatedUser);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
      return updatedUser;
    }

    return null;
  },
};
