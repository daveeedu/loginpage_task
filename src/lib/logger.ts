import { env } from '@/config/env';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: Record<string, unknown>;
}

function createLogEntry(
  level: LogLevel,
  message: string,
  data?: Record<string, unknown>,
): LogEntry {
  return {
    level,
    message,
    timestamp: new Date().toISOString(),
    data,
  };
}

function shouldLog(level: LogLevel): boolean {
  if (env.APP_ENV === 'production') {
    return level === 'warn' || level === 'error';
  }
  return true;
}

function emit(entry: LogEntry): void {
  if (!shouldLog(entry.level)) return;

  const prefix = `[${entry.timestamp}] [${entry.level.toUpperCase()}]`;

  switch (entry.level) {
    case 'debug':
      console.debug(prefix, entry.message, entry.data ?? '');
      break;
    case 'info':
      console.info(prefix, entry.message, entry.data ?? '');
      break;
    case 'warn':
      console.warn(prefix, entry.message, entry.data ?? '');
      break;
    case 'error':
      console.error(prefix, entry.message, entry.data ?? '');
      break;
  }

  // Hook: send to external monitoring (Sentry, DataDog, etc.)
  // if (env.APP_ENV === 'production' && entry.level === 'error') {
  //   externalMonitor.captureError(entry);
  // }
}

export const logger = {
  debug: (message: string, data?: Record<string, unknown>) =>
    emit(createLogEntry('debug', message, data)),
  info: (message: string, data?: Record<string, unknown>) =>
    emit(createLogEntry('info', message, data)),
  warn: (message: string, data?: Record<string, unknown>) =>
    emit(createLogEntry('warn', message, data)),
  error: (message: string, data?: Record<string, unknown>) =>
    emit(createLogEntry('error', message, data)),
};
