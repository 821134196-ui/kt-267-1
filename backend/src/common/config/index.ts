/**
 * 环境配置模块
 * 统一读取和验证环境变量，提供类型安全的配置访问
 */
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface AppConfig {
  port: number;
  nodeEnv: string;
  jwt: {
    secret: string;
    expiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string;
  };
  redis: {
    host: string;
    port: number;
    password?: string;
  };
  cors: {
    origins: string[];
  };
  rateLimit: {
    windowMs: number;
    maxRequests: number;
  };
  logLevel: string;
}

function getEnvNumber(key: string, defaultValue: number): number {
  const value = process.env[key];
  if (value === undefined || value === '') return defaultValue;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

function getEnvString(key: string, defaultValue: string): string {
  return process.env[key] || defaultValue;
}

function getEnvArray(key: string, defaultValue: string[], separator = ','): string[] {
  const value = process.env[key];
  if (!value) return defaultValue;
  return value.split(separator).map((s) => s.trim()).filter(Boolean);
}

export const config: AppConfig = {
  port: getEnvNumber('PORT', 3000),
  nodeEnv: getEnvString('NODE_ENV', 'development'),
  jwt: {
    secret: getEnvString('JWT_SECRET', 'dev-secret-change-me'),
    expiresIn: getEnvString('JWT_EXPIRES_IN', '7d'),
    refreshSecret: getEnvString('JWT_REFRESH_SECRET', 'dev-refresh-secret-change-me'),
    refreshExpiresIn: getEnvString('JWT_REFRESH_EXPIRES_IN', '30d'),
  },
  redis: {
    host: getEnvString('REDIS_HOST', 'localhost'),
    port: getEnvNumber('REDIS_PORT', 6379),
    password: process.env.REDIS_PASSWORD || undefined,
  },
  cors: {
    origins: getEnvArray('CORS_ORIGIN', ['http://localhost:5173']),
  },
  rateLimit: {
    windowMs: getEnvNumber('RATE_LIMIT_WINDOW_MS', 15 * 60 * 1000),
    maxRequests: getEnvNumber('RATE_LIMIT_MAX_REQUESTS', 100),
  },
  logLevel: getEnvString('LOG_LEVEL', 'info'),
};

export default config;
