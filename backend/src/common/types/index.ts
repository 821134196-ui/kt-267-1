/**
 * 全局DTO类型定义
 * 提供统一的响应结构、分页参数、角色枚举等公共类型
 */

/**
 * 系统角色枚举
 */
export enum Role {
  PRINCIPAL = 'PRINCIPAL',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
}

/**
 * 统一API响应结构
 */
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}

/**
 * 分页请求参数
 */
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * 分页响应数据
 */
export interface PaginatedData<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * JWT Token中携带的用户信息
 */
export interface JwtPayload {
  userId: string;
  username: string;
  role: Role;
  teacherId?: string;
  parentId?: string;
  iat?: number;
  exp?: number;
}

/**
 * 扩展Express Request类型，添加用户信息和数据隔离上下文
 */
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
      dataScope?: {
        childIds?: string[];
        classIds?: string[];
        kindergartenId?: string;
      };
    }
  }
}

/**
 * 通用ID参数
 */
export interface IdParam {
  id: string;
}

/**
 * 日期范围筛选
 */
export interface DateRangeFilter {
  startDate?: string;
  endDate?: string;
}

/**
 * 通用操作结果
 */
export interface OperationResult {
  success: boolean;
  id?: string;
  message?: string;
}

/**
 * 批量操作结果
 */
export interface BatchOperationResult {
  successCount: number;
  failCount: number;
  results: Array<{ id: string; success: boolean; message?: string }>;
}

/**
 * 通用KeyValue对
 */
export interface KeyValue<T = any> {
  key: string;
  value: T;
}

/**
 * 统计指标
 */
export interface StatMetric {
  label: string;
  value: number;
  unit?: string;
  trend?: number;
}

/**
 * 趋势数据点
 */
export interface TrendPoint {
  date: string;
  value: number;
  label?: string;
}

/**
 * 通知类型
 */
export type NotificationType = 'daily_report' | 'alert' | 'announcement' | 'reminder';

/**
 * 通知渠道
 */
export type NotificationChannel = 'in_app' | 'sms' | 'push';
