/**
 * JWT鉴权中间件
 * 验证请求头中的Bearer Token，将解析后的用户信息挂载到req.user
 */
import { Request, Response, NextFunction } from 'express';
import { extractTokenFromHeader, verifyAccessToken } from '../utils/crypto';
import { UnauthorizedError } from '../errors';
import { Role } from '../types';

/**
 * JWT鉴权中间件
 * 要求请求必须携带有效的Authorization: Bearer <token>
 */
export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (!token) {
      throw new UnauthorizedError('缺少认证Token', 'MISSING_TOKEN');
    }
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error) {
    next(error);
  }
}

/**
 * 可选JWT鉴权中间件
 * 如果有Token则解析并挂载用户信息，没有也不报错（用于公开接口但需区分用户）
 */
export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (token) {
      const payload = verifyAccessToken(token);
      req.user = payload;
    }
    next();
  } catch {
    next();
  }
}

/**
 * 角色校验中间件工厂
 * 允许指定的角色访问接口
 */
export function requireRoles(...allowedRoles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new UnauthorizedError('未登录', 'NOT_LOGGED_IN');
    }
    if (!allowedRoles.includes(req.user.role)) {
      const { ForbiddenError } = require('../errors');
      throw new ForbiddenError(
        `角色 ${req.user.role} 无权限访问，需要角色: ${allowedRoles.join('/')}`
      );
    }
    next();
  };
}

/**
 * 快捷角色校验中间件
 */
export const requirePrincipal = requireRoles(Role.PRINCIPAL);
export const requireTeacher = requireRoles(Role.TEACHER);
export const requireParent = requireRoles(Role.PARENT);
export const requireTeacherOrPrincipal = requireRoles(Role.TEACHER, Role.PRINCIPAL);
export const requireParentOrPrincipal = requireRoles(Role.PARENT, Role.PRINCIPAL);
export const requireAllRoles = requireRoles(Role.PRINCIPAL, Role.TEACHER, Role.PARENT);
