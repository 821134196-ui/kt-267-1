/**
 * 权限模块 业务逻辑层 (Service)
 * 处理登录、Token管理、角色权限、家长绑定孩子等核心业务逻辑
 */
import {
  UnauthorizedError,
  NotFoundError,
  ConflictError,
  ForbiddenError,
  BadRequestError,
} from '../../common/errors';
import { Role } from '../../common/types';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../../common/utils/crypto';
import { getMockDataScope } from '../../common/middleware/data-scope.middleware';
import {
  findUserByUsername,
  findUserById,
  verifyUserPassword,
  toUserInfo,
  getRolePermissions,
  getAllRoles,
  updateRolePermissions,
  findChildByInviteCode,
  createGuardianRelation,
  queryAuditLogs,
  addAuditLog,
} from './auth.repo';
import {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  BindChildRequest,
  BindChildResponse,
  UserInfo,
  RoleInfo,
  AuditLogQueryParams,
  AuditLogEntry,
  CurrentUserInfo,
} from './auth.dto';

/**
 * 用户登录
 */
export async function login(payload: LoginRequest): Promise<LoginResponse> {
  console.log('[AuthService] login:', payload.username);

  const user = await findUserByUsername(payload.username);
  if (!user) {
    throw new UnauthorizedError('用户名或密码错误');
  }

  if (payload.role && user.role !== payload.role) {
    throw new UnauthorizedError('该账号角色不匹配');
  }

  const passwordValid = await verifyUserPassword(payload.password, user.passwordHash);
  if (!passwordValid) {
    throw new UnauthorizedError('用户名或密码错误');
  }

  const permissions = await getRolePermissions(user.role);
  const userInfo = toUserInfo(user);

  const accessToken = generateAccessToken({
    userId: user.id,
    username: user.username,
    role: user.role,
    teacherId: user.teacherId,
    parentId: user.parentId,
  });

  const refreshToken = generateRefreshToken({
    userId: user.id,
    username: user.username,
    role: user.role,
  });

  await addAuditLog({
    userId: user.id,
    username: user.username,
    action: 'LOGIN',
    resource: 'auth',
    detail: { role: user.role, loginAt: new Date().toISOString() },
  });

  return {
    accessToken,
    refreshToken,
    tokenType: 'Bearer',
    expiresIn: '7d',
    user: { ...userInfo, permissions },
  };
}

/**
 * 用户登出
 */
export async function logout(userId: string, username: string): Promise<{ success: boolean; message: string }> {
  console.log('[AuthService] logout:', userId);

  await addAuditLog({
    userId,
    username,
    action: 'LOGOUT',
    resource: 'auth',
    detail: { logoutAt: new Date().toISOString() },
  });

  return {
    success: true,
    message: '登出成功',
  };
}

/**
 * 刷新Access Token
 */
export async function refreshToken(payload: RefreshTokenRequest): Promise<RefreshTokenResponse> {
  console.log('[AuthService] refreshToken');

  try {
    const decoded = verifyRefreshToken(payload.refreshToken);
    const user = await findUserById(decoded.userId);

    if (!user) {
      throw new UnauthorizedError('用户不存在或已被禁用');
    }

    const newAccessToken = generateAccessToken({
      userId: user.id,
      username: user.username,
      role: user.role,
      teacherId: user.teacherId,
      parentId: user.parentId,
    });

    const newRefreshToken = generateRefreshToken({
      userId: user.id,
      username: user.username,
      role: user.role,
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      tokenType: 'Bearer',
      expiresIn: '7d',
    };
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      throw error;
    }
    throw new UnauthorizedError('Refresh Token无效或已过期');
  }
}

/**
 * 获取当前用户信息（含权限和数据范围）
 */
export async function getCurrentUser(
  userId: string,
  userRole: Role,
  teacherId?: string,
  parentId?: string
): Promise<CurrentUserInfo> {
  console.log('[AuthService] getCurrentUser:', userId);

  const user = await findUserById(userId);
  if (!user) {
    throw new NotFoundError('用户不存在');
  }

  const permissions = await getRolePermissions(user.role);
  const userInfo = toUserInfo(user);
  const dataScope = getMockDataScope(userId, userRole, teacherId, parentId);

  return {
    ...userInfo,
    permissions,
    dataScope,
  };
}

/**
 * 家长通过邀请码绑定孩子
 */
export async function bindChild(
  parentUserId: string,
  parentId: string,
  payload: BindChildRequest
): Promise<BindChildResponse> {
  console.log('[AuthService] bindChild:', parentId, payload.inviteCode);

  const child = await findChildByInviteCode(payload.inviteCode);
  if (!child) {
    throw new NotFoundError('邀请码无效或已过期');
  }

  const result = await createGuardianRelation(
    parentId,
    child.childId,
    payload.relation,
    payload.isPrimary ?? false
  );

  await addAuditLog({
    userId: parentUserId,
    action: 'BIND_CHILD',
    resource: 'guardian_child',
    resourceId: child.childId,
    detail: { relation: payload.relation, childName: child.childName },
  });

  return result;
}

/**
 * 获取所有角色列表
 */
export async function getRolesList(): Promise<RoleInfo[]> {
  console.log('[AuthService] getRolesList');
  return getAllRoles();
}

/**
 * 更新角色权限
 */
export async function updateRolePermissionsService(
  roleId: string,
  permissions: string[]
): Promise<RoleInfo> {
  console.log('[AuthService] updateRolePermissions:', roleId);

  if (!(roleId in Role)) {
    throw new NotFoundError('角色不存在');
  }

  const updated = await updateRolePermissions(roleId as Role, permissions);
  if (!updated) {
    throw new NotFoundError('角色不存在');
  }

  return updated;
}

/**
 * 查询审计日志
 */
export async function getAuditLogs(params: AuditLogQueryParams): Promise<{
  list: AuditLogEntry[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}> {
  console.log('[AuthService] getAuditLogs');

  const { page, pageSize, ...filters } = params;
  const result = await queryAuditLogs({
    page,
    pageSize,
    ...filters,
  });

  const totalPages = Math.ceil(result.total / pageSize);

  return {
    ...result,
    page,
    pageSize,
    totalPages,
  };
}
