/**
 * 权限模块 路由层 (Routes)
 * 定义权限相关的API路由和中间件组合
 */
import { Router, Request, Response, NextFunction } from 'express';
import {
  requireAuth,
  requirePrincipal,
  requireParent,
} from '../../common/middleware/auth.middleware';
import { dataScopeIsolation } from '../../common/middleware/data-scope.middleware';
import { validateBody } from '../../common/middleware/validate.middleware';
import { success, paginatedSuccess } from '../../common/utils/response';
import { z } from 'zod';
import {
  LoginSchema,
  RefreshTokenSchema,
  BindChildSchema,
  UpdateRolePermissionsSchema,
  AuditLogQuerySchema,
} from './auth.dto';
import {
  login,
  logout,
  refreshToken as refreshTokenService,
  getCurrentUser,
  bindChild,
  getRolesList,
  updateRolePermissionsService,
  getAuditLogs,
} from './auth.service';

const router = Router();
const API_PREFIX = '/api/v1/auth';

/**
 * POST /api/v1/auth/login - 用户登录（公开）
 */
router.post(
  `${API_PREFIX}/login`,
  validateBody(LoginSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await login(req.body);
      res.json(success(result, '登录成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/v1/auth/logout - 用户登出（需登录）
 */
router.post(
  `${API_PREFIX}/logout`,
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await logout(req.user!.userId, req.user!.username);
      res.json(success(result, '登出成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/v1/auth/refresh - 刷新Token（公开）
 */
router.post(
  `${API_PREFIX}/refresh`,
  validateBody(RefreshTokenSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await refreshTokenService(req.body);
      res.json(success(result, 'Token刷新成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/auth/me - 获取当前用户信息（需登录）
 */
router.get(
  `${API_PREFIX}/me`,
  requireAuth,
  dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await getCurrentUser(
        req.user!.userId,
        req.user!.role,
        req.user!.teacherId,
        req.user!.parentId
      );
      res.json(success(result, '获取用户信息成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/v1/auth/parent/bind-child - 家长绑定孩子（家长角色）
 */
router.post(
  `${API_PREFIX}/parent/bind-child`,
  requireAuth,
  requireParent,
  validateBody(BindChildSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await bindChild(
        req.user!.userId,
        req.user!.parentId || 'parent-001',
        req.body
      );
      res.json(success(result, '绑定成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/auth/roles - 获取角色列表（园长角色）
 */
router.get(
  `${API_PREFIX}/roles`,
  requireAuth,
  requirePrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await getRolesList();
      res.json(success(result, '获取角色列表成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/v1/auth/roles/:id/permissions - 更新角色权限（园长角色）
 */
const roleIdParamsSchema = z.object({
  id: z.enum([Role.PRINCIPAL, Role.TEACHER, Role.PARENT], {
    required_error: '角色ID不能为空',
  }),
});

router.put(
  `${API_PREFIX}/roles/:id/permissions`,
  requireAuth,
  requirePrincipal,
  validateBody(UpdateRolePermissionsSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await updateRolePermissionsService(req.params.id, req.body.permissions);
      res.json(success(result, '更新角色权限成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/auth/audit-logs - 获取审计日志（园长角色）
 */
router.get(
  `${API_PREFIX}/audit-logs`,
  requireAuth,
  requirePrincipal,
  (req, _res, next) => {
    try {
      AuditLogQuerySchema.parse(req.query);
      next();
    } catch (error) {
      next(error);
    }
  },
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = AuditLogQuerySchema.parse(req.query);
      const result = await getAuditLogs(params);
      res.json(paginatedSuccess(result.list, result.total, result.page, result.pageSize));
    } catch (error) {
      next(error);
    }
  }
);

export default router;
export { API_PREFIX as AUTH_API_PREFIX };
