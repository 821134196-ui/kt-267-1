/**
 * 全局错误处理中间件
 * 统一捕获并转换各类错误为标准响应格式
 */
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors';
import { fail } from '../utils/response';
import config from '../config';

/**
 * Express错误处理中间件
 * 注意：必须保持 (err, req, res, next) 四个参数，Express才会识别为错误中间件
 */
export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isDev = config.nodeEnv === 'development';

  let statusCode = 500;
  let errorCode = 500;
  let message = '服务器内部错误';
  let details: any = undefined;

  if (err instanceof AppError) {
    statusCode = err.httpStatus;
    message = err.message;
    details = err.details;
    errorCode = mapCodeToNumber(err.code);
  } else if (err.name === 'ZodError') {
    statusCode = 422;
    errorCode = 422;
    message = '参数校验失败';
    details = err.issues?.map((issue: any) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
  } else if (err.name === 'SyntaxError' && 'body' in err) {
    statusCode = 400;
    errorCode = 400;
    message = '请求体JSON格式错误';
  } else if (err.type === 'entity.too.large') {
    statusCode = 413;
    errorCode = 413;
    message = '请求体过大';
  } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    statusCode = 400;
    errorCode = 400;
    message = '文件上传字段不匹配';
  } else if (err.code === 'ENOENT') {
    statusCode = 404;
    errorCode = 404;
    message = '资源不存在';
  } else {
    message = isDev ? err.message : '服务器内部错误';
  }

  if (isDev) {
    console.error('[Error]', {
      path: req.path,
      method: req.method,
      message: err.message,
      stack: err.stack,
      details,
    });
  } else {
    console.error('[Error]', {
      path: req.path,
      method: req.method,
      message: err.message,
    });
  }

  const response = fail(errorCode, message, isDev ? details : undefined);
  res.status(statusCode).json(response);
}

/**
 * 将错误码枚举映射为数字
 */
function mapCodeToNumber(code: string): number {
  const codeMap: Record<string, number> = {
    SUCCESS: 200,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    VALIDATION_ERROR: 422,
    INTERNAL_SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503,
  };
  return codeMap[code] || 500;
}

/**
 * 404未找到处理中间件
 */
export function notFoundHandler(req: Request, _res: Response, _next: NextFunction): void {
  const { NotFoundError } = require('../errors');
  throw new NotFoundError(`接口不存在: ${req.method} ${req.path}`);
}
