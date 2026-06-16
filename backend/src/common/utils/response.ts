/**
 * 统一响应包装工具
 * 所有API返回格式统一为 { code, message, data, timestamp }
 */
import { ApiResponse } from '../types';

export enum ResponseCode {
  SUCCESS = 200,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  VALIDATION_ERROR = 422,
  INTERNAL_SERVER_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}

/**
 * 成功响应包装
 */
export function success<T = any>(data: T, message: string = '操作成功'): ApiResponse<T> {
  return {
    code: ResponseCode.SUCCESS,
    message,
    data,
    timestamp: Date.now(),
  };
}

/**
 * 失败响应包装
 */
export function fail<T = any>(
  code: number,
  message: string,
  data?: T
): ApiResponse<T | null> {
  return {
    code,
    message,
    data: data ?? null,
    timestamp: Date.now(),
  };
}

/**
 * 分页响应包装
 */
export function paginatedSuccess<T>(
  list: T[],
  total: number,
  page: number,
  pageSize: number,
  message: string = '查询成功'
): ApiResponse<{ list: T[]; total: number; page: number; pageSize: number; totalPages: number }> {
  const totalPages = Math.ceil(total / pageSize);
  return {
    code: ResponseCode.SUCCESS,
    message,
    data: {
      list,
      total,
      page,
      pageSize,
      totalPages,
    },
    timestamp: Date.now(),
  };
}

/**
 * 创建响应包装器
 */
export const Response = {
  success,
  fail,
  paginated: paginatedSuccess,
};

export default Response;
