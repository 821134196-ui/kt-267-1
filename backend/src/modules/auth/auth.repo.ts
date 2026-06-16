/**
 * 权限模块 数据访问层 (Repository)
 * 使用Mock数据模拟数据库查询，便于前端对接
 */
import { Role } from '../../common/types';
import { generateId } from '../../common/utils/crypto';
import { UserInfo, RoleInfo, AuditLogEntry } from './auth.dto';

/**
 * 模拟用户数据库
 */
const MOCK_USERS: Array<{
  id: string;
  username: string;
  passwordHash: string;
  role: Role;
  phone?: string;
  email?: string;
  avatar?: string;
  active: boolean;
  teacherId?: string;
  parentId?: string;
  employeeNo?: string;
}> = [
  {
    id: 'user-principal-001',
    username: 'principal',
    passwordHash: '$2a$10$mockhash1principal12345678901234567890',
    role: Role.PRINCIPAL,
    phone: '13800000001',
    email: 'principal@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=principal',
    active: true,
  },
  {
    id: 'user-teacher-001',
    username: 'teacher001',
    passwordHash: '$2a$10$mockhash2teacher0011234567890123456',
    role: Role.TEACHER,
    phone: '13800000002',
    email: 'teacher001@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher001',
    active: true,
    teacherId: 'teacher-001',
    employeeNo: 'T2024001',
  },
  {
    id: 'user-teacher-002',
    username: 'teacher002',
    passwordHash: '$2a$10$mockhash3teacher0021234567890123456',
    role: Role.TEACHER,
    phone: '13800000003',
    email: 'teacher002@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher002',
    active: true,
    teacherId: 'teacher-002',
    employeeNo: 'T2024002',
  },
  {
    id: 'user-parent-001',
    username: 'parent001',
    passwordHash: '$2a$10$mockhash4parent001123456789012345678',
    role: Role.PARENT,
    phone: '13900000001',
    email: 'parent001@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=parent001',
    active: true,
    parentId: 'parent-001',
  },
  {
    id: 'user-parent-002',
    username: 'parent002',
    passwordHash: '$2a$10$mockhash5parent002123456789012345678',
    role: Role.PARENT,
    phone: '13900000002',
    email: 'parent002@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=parent002',
    active: true,
    parentId: 'parent-002',
  },
];

/**
 * 模拟角色权限数据库
 */
const MOCK_ROLES: RoleInfo[] = [
  {
    id: Role.PRINCIPAL,
    name: '园长',
    description: '园所最高管理者，拥有所有权限',
    permissions: [
      'dashboard:view',
      'archive:manage',
      'archive:view',
      'care:view',
      'health:view',
      'health:manage',
      'interaction:manage',
      'interaction:view',
      'stats:view',
      'stats:export',
      'auth:manage',
      'auth:audit',
    ],
  },
  {
    id: Role.TEACHER,
    name: '教师',
    description: '班级老师，负责照护记录录入、晨午检、家园沟通',
    permissions: [
      'dashboard:view',
      'archive:view',
      'care:create',
      'care:edit',
      'care:view',
      'care:delete',
      'health:create',
      'health:edit',
      'health:view',
      'interaction:create',
      'interaction:view',
      'interaction:edit',
    ],
  },
  {
    id: Role.PARENT,
    name: '家长',
    description: '孩子监护人，仅可查看自己孩子的数据',
    permissions: [
      'care:view',
      'health:view',
      'interaction:view',
      'interaction:create',
      'stats:view',
    ],
  },
];

/**
 * 模拟审计日志
 */
let MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'audit-001',
    userId: 'user-teacher-001',
    username: 'teacher001',
    action: 'CREATE',
    resource: 'care_record',
    resourceId: 'care-001',
    detail: { recordType: 'meal', childId: 'child-001' },
    ip: '192.168.1.101',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'audit-002',
    userId: 'user-principal-001',
    username: 'principal',
    action: 'UPDATE',
    resource: 'announcement',
    resourceId: 'announce-001',
    detail: { title: '家长会通知' },
    ip: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

/**
 * 模拟邀请码映射
 */
const MOCK_INVITE_CODES: Record<string, { childId: string; childName: string }> = {
  '123456': { childId: 'child-001', childName: '张小宝' },
  '234567': { childId: 'child-002', childName: '李小美' },
  '345678': { childId: 'child-003', childName: '王小豆' },
  '456789': { childId: 'child-004', childName: '赵小乐' },
  '567890': { childId: 'child-005', childName: '孙小芳' },
  '678901': { childId: 'child-006', childName: '周小杰' },
};

/**
 * 根据用户名查找用户
 */
export async function findUserByUsername(username: string): Promise<typeof MOCK_USERS[0] | null> {
  console.log('[AuthRepo] findUserByUsername:', username);
  return MOCK_USERS.find((u) => u.username === username && u.active) || null;
}

/**
 * 根据ID查找用户
 */
export async function findUserById(userId: string): Promise<typeof MOCK_USERS[0] | null> {
  console.log('[AuthRepo] findUserById:', userId);
  return MOCK_USERS.find((u) => u.id === userId && u.active) || null;
}

/**
 * 用户密码验证（Mock实现）
 */
export async function verifyUserPassword(password: string, _passwordHash: string): Promise<boolean> {
  console.log('[AuthRepo] verifyUserPassword');
  const validPasswords: Record<string, string> = {
    principal: '123456',
    teacher001: '123456',
    teacher002: '123456',
    parent001: '123456',
    parent002: '123456',
  };
  return Object.values(validPasswords).includes(password);
}

/**
 * 将用户数据转换为UserInfo DTO
 */
export function toUserInfo(user: typeof MOCK_USERS[0]): UserInfo {
  return {
    userId: user.id,
    username: user.username,
    role: user.role,
    phone: user.phone,
    email: user.email,
    avatar: user.avatar,
    teacherId: user.teacherId,
    parentId: user.parentId,
    employeeNo: user.employeeNo,
  };
}

/**
 * 获取角色权限列表
 */
export async function getRolePermissions(role: Role): Promise<string[]> {
  console.log('[AuthRepo] getRolePermissions:', role);
  const roleInfo = MOCK_ROLES.find((r) => r.id === role);
  return roleInfo?.permissions || [];
}

/**
 * 获取所有角色列表
 */
export async function getAllRoles(): Promise<RoleInfo[]> {
  console.log('[AuthRepo] getAllRoles');
  return MOCK_ROLES;
}

/**
 * 更新角色权限
 */
export async function updateRolePermissions(
  roleId: Role,
  permissions: string[]
): Promise<RoleInfo | null> {
  console.log('[AuthRepo] updateRolePermissions:', roleId);
  const index = MOCK_ROLES.findIndex((r) => r.id === roleId);
  if (index === -1) return null;
  MOCK_ROLES[index].permissions = permissions;
  return MOCK_ROLES[index];
}

/**
 * 通过邀请码查找孩子
 */
export async function findChildByInviteCode(
  inviteCode: string
): Promise<{ childId: string; childName: string } | null> {
  console.log('[AuthRepo] findChildByInviteCode:', inviteCode);
  return MOCK_INVITE_CODES[inviteCode] || null;
}

/**
 * 创建监护关系（Mock）
 */
export async function createGuardianRelation(
  parentId: string,
  childId: string,
  relation: string,
  isPrimary: boolean
): Promise<{ guardianId: string; childId: string; childName: string; relation: string; isPrimary: boolean }> {
  console.log('[AuthRepo] createGuardianRelation:', { parentId, childId, relation });
  const guardianId = generateId();
  const childEntry = Object.values(MOCK_INVITE_CODES).find((c) => c.childId === childId);
  return {
    guardianId,
    childId,
    childName: childEntry?.childName || '未知',
    relation,
    isPrimary,
  };
}

/**
 * 查询审计日志（分页）
 */
export async function queryAuditLogs(params: {
  page: number;
  pageSize: number;
  userId?: string;
  action?: string;
  resource?: string;
  startDate?: string;
  endDate?: string;
}): Promise<{ list: AuditLogEntry[]; total: number }> {
  console.log('[AuthRepo] queryAuditLogs:', params);
  let filtered = [...MOCK_AUDIT_LOGS];

  if (params.userId) {
    filtered = filtered.filter((l) => l.userId === params.userId);
  }
  if (params.action) {
    filtered = filtered.filter((l) => l.action === params.action);
  }
  if (params.resource) {
    filtered = filtered.filter((l) => l.resource === params.resource);
  }
  if (params.startDate) {
    filtered = filtered.filter((l) => l.createdAt >= params.startDate!);
  }
  if (params.endDate) {
    filtered = filtered.filter((l) => l.createdAt <= params.endDate!);
  }

  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const total = filtered.length;
  const start = (params.page - 1) * params.pageSize;
  const list = filtered.slice(start, start + params.pageSize);

  return { list, total };
}

/**
 * 添加审计日志
 */
export async function addAuditLog(log: Omit<AuditLogEntry, 'id' | 'createdAt'>): Promise<AuditLogEntry> {
  console.log('[AuthRepo] addAuditLog:', log.action);
  const newLog: AuditLogEntry = {
    ...log,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  MOCK_AUDIT_LOGS.unshift(newLog);
  return newLog;
}
