import type { AxiosError, AxiosInstance } from 'axios';
import type { ApiErrorResponse } from '@/types/api.types';
import { logger } from '@/lib/logger';

export class AppError extends Error {
  statusCode: number;
  errors?: Record<string, string[]>;
  traceId?: string;

  constructor(
    message: string,
    statusCode: number,
    errors?: Record<string, string[]>,
    traceId?: string,
  ) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.errors = errors;
    this.traceId = traceId;
  }
}

function normalizeError(error: AxiosError<ApiErrorResponse>): AppError {
  if (error.response?.data) {
    const { title, status, detail, errors, traceId } = error.response.data;
    return new AppError(
      detail ?? title ?? 'An unexpected error occurred',
      status ?? error.response.status,
      errors,
      traceId,
    );
  }

  if (error.request && !error.response) {
    return new AppError('Network error — please check your connection', 0);
  }

  return new AppError(
    error.message ?? 'An unexpected error occurred',
    error.response?.status ?? 500,
  );
}

export function attachErrorInterceptor(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
      const appError = normalizeError(error);

      logger.error('API Error', {
        url: error.config?.url,
        method: error.config?.method,
        status: appError.statusCode,
        message: appError.message,
        traceId: appError.traceId,
      });

      return Promise.reject(appError);
    },
  );
}
