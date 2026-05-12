export const env = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? 'https://dummyjson.com',
  APP_ENV: (import.meta.env.VITE_APP_ENV ?? 'development') as
    | 'development'
    | 'staging'
    | 'production',
  ENABLE_DEVTOOLS: import.meta.env.VITE_ENABLE_DEVTOOLS === 'true',
  TOKEN_REFRESH_THRESHOLD_MS: 5 * 60 * 1000,
} as const;
