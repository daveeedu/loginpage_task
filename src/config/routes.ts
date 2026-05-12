export const ROUTES = {
  HOME: '/home',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  DASHBOARD: {
    ROOT: '/dashboard',
    OVERVIEW: '/dashboard/overview',
    ANALYTICS: '/dashboard/analytics',
  },
  ADMIN: {
    ROOT: '/admin',
    USERS: '/admin/users',
    SETTINGS: '/admin/settings',
    ROLES: '/admin/roles',
  },
} as const;
