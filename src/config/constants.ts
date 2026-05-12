export const APP_NAME = 'Unstop';

export const STORAGE_KEYS = {
  AUTH_USER: 'authUser',
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  THEME: 'theme',
} as const;

export const QUERY_KEYS = {
  AUTH: {
    USER: ['auth', 'user'] as const,
    SESSION: ['auth', 'session'] as const,
  },
  DASHBOARD: {
    OVERVIEW: ['dashboard', 'overview'] as const,
    ANALYTICS: ['dashboard', 'analytics'] as const,
  },
  ADMIN: {
    USERS: ['admin', 'users'] as const,
    ROLES: ['admin', 'roles'] as const,
  },
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

export const UserRole = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
