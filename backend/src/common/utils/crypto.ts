/**
 * 加密工具函数
 * 提供密码哈希、JWT Token生成与验证等功能
 */
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import config from '../config';
import { JwtPayload, Role } from '../types';
import { UnauthorizedError } from '../errors';

const SALT_ROUNDS = 10;

/**
 * 生成UUID
 */
export function generateId(): string {
  return uuidv4();
}

/**
 * 生成6位数字邀请码
 */
export function generateInviteCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * 密码哈希加密
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * 密码验证
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * 生成Access Token
 */
export function generateAccessToken(payload: {
  userId: string;
  username: string;
  role: Role;
  teacherId?: string;
  parentId?: string;
}): string {
  return jwt.sign(
    payload,
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
}

/**
 * 生成Refresh Token
 */
export function generateRefreshToken(payload: {
  userId: string;
  username: string;
  role: Role;
}): string {
  return jwt.sign(
    payload,
    config.jwt.refreshSecret,
    { expiresIn: config.jwt.refreshExpiresIn }
  );
}

/**
 * 验证Access Token
 */
export function verifyAccessToken(token: string): JwtPayload {
  try {
    return jwt.verify(token, config.jwt.secret) as JwtPayload;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new UnauthorizedError('Token已过期', 'TOKEN_EXPIRED');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new UnauthorizedError('无效的Token', 'INVALID_TOKEN');
    }
    throw new UnauthorizedError('Token验证失败');
  }
}

/**
 * 验证Refresh Token
 */
export function verifyRefreshToken(token: string): JwtPayload {
  try {
    return jwt.verify(token, config.jwt.refreshSecret) as JwtPayload;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new UnauthorizedError('Refresh Token已过期', 'REFRESH_TOKEN_EXPIRED');
    }
    throw new UnauthorizedError('无效的Refresh Token');
  }
}

/**
 * 从Authorization header中提取Token
 */
export function extractTokenFromHeader(authHeader?: string): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.slice(7);
}

/**
 * 生成随机字符串（用作临时密码等）
 */
export function generateRandomString(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * 简单的对称加密切名（用于日志脱敏等）
 */
export function maskString(str: string, start: number = 3, end: number = 4): string {
  if (str.length <= start + end) {
    return '*'.repeat(str.length);
  }
  return str.slice(0, start) + '*'.repeat(str.length - start - end) + str.slice(-end);
}

/**
 * 手机号脱敏
 */
export function maskPhone(phone: string): string {
  return maskString(phone, 3, 4);
}
