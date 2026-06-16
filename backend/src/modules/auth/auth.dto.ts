/**
 * 权限模块 DTO 定义
 * 包含登录、Token、用户信息等相关的数据结构和Zod校验Schema
 */
import { z } from 'zod';
import { Role } from '../../common/types';

/**
 * 登录请求 Schema
 */
export const LoginSchema = z.object({
  username: z.string().min(2, '用户名至少2个字符').max(50, '用户名最多50个字符'),
  password: z.string().min(6, '密码至少6个字符').max(100, '密码最多100个字符'),
  role: z.enum([Role.PRINCIPAL, Role.TEACHER, Role.PARENT]).optional(),
});

export type LoginRequest = z.infer<typeof LoginSchema>;

/**
 * 登录响应
 */
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: string;
  user: UserInfo;
}

/**
 * 用户信息
 */
export interface UserInfo {
  userId: string;
  username: string;
  role: Role;
  phone?: string;
  email?: string;
  avatar?: string;
  teacherId?: string;
  parentId?: string;
  employeeNo?: string;
  permissions?: string[];
}

/**
 * 刷新Token请求 Schema
 */
export const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh Token不能为空'),
});

export type RefreshTokenRequest = z.infer<typeof RefreshTokenSchema>;

/**
 * 刷新Token响应
 */
export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: string;
}

/**
 * 家长绑定孩子请求 Schema
 */
export const BindChildSchema = z.object({
  inviteCode: z.string().length(6, '邀请码必须为6位'),
  relation: z.string().min(1, '亲属关系不能为空'),
  isPrimary: z.boolean().optional().default(false),
});

export type BindChildRequest = z.infer<typeof BindChildSchema>;

/**
 * 绑定孩子响应
 */
export interface BindChildResponse {
  guardianId: string;
  childId: string;
  childName: string;
  relation: string;
  isPrimary: boolean;
}

/**
 * 角色信息
 */
export interface RoleInfo {
  id: Role;
  name: string;
  description: string;
  permissions: string[];
}

/**
 * 更新角色权限请求 Schema
 */
export const UpdateRolePermissionsSchema = z.object({
  permissions: z.array(z.string()).min(1, '权限列表不能为空'),
});

export type UpdateRolePermissionsRequest = z.infer<typeof UpdateRolePermissionsSchema>;

/**
 * 审计日志查询参数 Schema
 */
export const AuditLogQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(20),
  userId: z.string().optional(),
  action: z.string().optional(),
  resource: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export type AuditLogQueryParams = z.infer<typeof AuditLogQuerySchema>;

/**
 * 审计日志条目
 */
export interface AuditLogEntry {
  id: string;
  userId: string;
  username?: string;
  action: string;
  resource: string;
  resourceId?: string;
  detail?: any;
  ip?: string;
  userAgent?: string;
  createdAt: string;
}

/**
 * 登出响应
 */
export interface LogoutResponse {
  success: boolean;
  message: string;
}

/**
 * 当前用户权限信息
 */
export interface CurrentUserInfo extends UserInfo {
  permissions: string[];
  dataScope: {
    childIds?: string[];
    classIds?: string[];
    kindergartenId?: string;
  };
}
