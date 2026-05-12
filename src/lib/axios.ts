import axios from 'axios';
import { env } from '@/config/env';
import { attachAuthInterceptor } from './interceptors/auth.interceptor';
import { attachRefreshInterceptor } from './interceptors/refresh.interceptor';
import { attachErrorInterceptor } from './interceptors/error.interceptor';

const apiClient = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

attachAuthInterceptor(apiClient);
attachRefreshInterceptor(apiClient);
attachErrorInterceptor(apiClient);

export { apiClient };
