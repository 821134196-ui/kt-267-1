/**
 * 数据隔离中间件
 * 根据用户角色自动注入数据范围过滤条件：
 * - PARENT：只能访问自己监护的孩子数据（childIds）
 * - TEACHER：只能访问自己带的班级数据（classIds）
 * - PRINCIPAL：无限制
 */
import { Request, Response, NextFunction } from 'express';
import { Role } from '../types';

/**
 * 模拟数据 - 实际项目中应从数据库查询
 */
const MOCK_PARENT_CHILD_MAP: Record<string, string[]> = {
  'parent-001': ['child-001', 'child-002'],
  'parent-002': ['child-003'],
  'parent-003': ['child-004', 'child-005'],
  'parent-004': ['child-006'],
};

const MOCK_TEACHER_CLASS_MAP: Record<string, string[]> = {
  'teacher-001': ['class-001', 'class-002'],
  'teacher-002': ['class-001'],
  'teacher-003': ['class-003'],
  'teacher-004': ['class-002', 'class-003'],
};

const MOCK_TEACHER_CHILD_MAP: Record<string, string[]> = {
  'teacher-001': ['child-001', 'child-002', 'child-003', 'child-004'],
  'teacher-002': ['child-001', 'child-002'],
  'teacher-003': ['child-005', 'child-006'],
  'teacher-004': ['child-003', 'child-004', 'child-005', 'child-006'],
};

const MOCK_KINDERGARTEN_ID = 'kg-001';

/**
 * 数据范围隔离中间件
 * 根据角色自动注入过滤条件到 req.dataScope
 */
export function dataScopeIsolation(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user) {
    return next();
  }

  const dataScope: {
    childIds?: string[];
    classIds?: string[];
    kindergartenId?: string;
  } = {};

  switch (req.user.role) {
    case Role.PRINCIPAL:
      dataScope.kindergartenId = MOCK_KINDERGARTEN_ID;
      break;

    case Role.TEACHER: {
      const teacherId = req.user.teacherId || 'teacher-001';
      dataScope.classIds = MOCK_TEACHER_CLASS_MAP[teacherId] || [];
      dataScope.childIds = MOCK_TEACHER_CHILD_MAP[teacherId] || [];
      dataScope.kindergartenId = MOCK_KINDERGARTEN_ID;
      break;
    }

    case Role.PARENT: {
      const parentId = req.user.parentId || 'parent-001';
      dataScope.childIds = MOCK_PARENT_CHILD_MAP[parentId] || [];
      break;
    }
  }

  req.dataScope = dataScope;
  next();
}

/**
 * 家长数据访问校验
 * 确保家长请求的childId在其监护范围内
 */
export function validateParentChildAccess(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user || !req.dataScope) {
    return next();
  }

  if (req.user.role === Role.PARENT) {
    const requestedChildId = 
      req.params.childId || 
      req.params.id || 
      req.body.childId || 
      req.query.childId as string;

    if (requestedChildId && req.dataScope.childIds) {
      if (!req.dataScope.childIds.includes(requestedChildId)) {
        const { ForbiddenError } = require('../errors');
        throw new ForbiddenError('无权访问该孩子的数据');
      }
    }
  }

  next();
}

/**
 * 教师班级访问校验
 * 确保教师请求的classId在其带教范围内
 */
export function validateTeacherClassAccess(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user || !req.dataScope) {
    return next();
  }

  if (req.user.role === Role.TEACHER) {
    const requestedClassId = 
      req.params.classId || 
      req.params.id || 
      req.body.classId || 
      req.query.classId as string;

    if (requestedClassId && req.dataScope.classIds) {
      if (!req.dataScope.classIds.includes(requestedClassId)) {
        const { ForbiddenError } = require('../errors');
        throw new ForbiddenError('无权访问该班级的数据');
      }
    }
  }

  next();
}

/**
 * 获取Mock数据映射（供其他模块使用）
 */
export function getMockDataScope(userId: string, role: Role, teacherId?: string, parentId?: string) {
  const scope: {
    childIds: string[];
    classIds: string[];
    kindergartenId?: string;
  } = {
    childIds: [],
    classIds: [],
  };

  switch (role) {
    case Role.PRINCIPAL:
      scope.kindergartenId = MOCK_KINDERGARTEN_ID;
      scope.classIds = ['class-001', 'class-002', 'class-003'];
      scope.childIds = ['child-001', 'child-002', 'child-003', 'child-004', 'child-005', 'child-006'];
      break;
    case Role.TEACHER: {
      const tid = teacherId || 'teacher-001';
      scope.classIds = MOCK_TEACHER_CLASS_MAP[tid] || [];
      scope.childIds = MOCK_TEACHER_CHILD_MAP[tid] || [];
      scope.kindergartenId = MOCK_KINDERGARTEN_ID;
      break;
    }
    case Role.PARENT: {
      const pid = parentId || 'parent-001';
      scope.childIds = MOCK_PARENT_CHILD_MAP[pid] || [];
      break;
    }
  }

  return scope;
}
