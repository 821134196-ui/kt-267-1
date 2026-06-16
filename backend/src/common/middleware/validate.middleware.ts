/**
 * Zod参数校验中间件
 * 支持校验 body / query / params，校验失败返回统一格式的错误响应
 */
import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ValidationError } from '../errors';

type ValidateTarget = 'body' | 'query' | 'params';

interface ValidationSchemas {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

/**
 * 格式化Zod错误信息
 */
function formatZodErrors(error: ZodError): Array<{ field: string; message: string }> {
  return error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
}

/**
 * 通用校验中间件工厂函数
 */
export function validate(schemas: ValidationSchemas) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const validationResults: Record<ValidateTarget, any> = {
        body: req.body,
        query: req.query,
        params: req.params,
      };

      (Object.keys(schemas) as ValidateTarget[]).forEach((target) => {
        const schema = schemas[target];
        if (schema) {
          const result = schema.safeParse(req[target]);
          if (!result.success) {
            const formattedErrors = formatZodErrors(result.error);
            throw new ValidationError(
              `${target}参数校验失败`,
              formattedErrors
            );
          }
          validationResults[target] = result.data;
        }
      });

      req.body = validationResults.body;
      req.query = validationResults.query;
      req.params = validationResults.params;

      next();
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Body校验中间件
 */
export function validateBody(schema: ZodSchema) {
  return validate({ body: schema });
}

/**
 * Query校验中间件
 */
export function validateQuery(schema: ZodSchema) {
  return validate({ query: schema });
}

/**
 * Params校验中间件
 */
export function validateParams(schema: ZodSchema) {
  return validate({ params: schema });
}

/**
 * 组合校验：Body + Params
 */
export function validateBodyAndParams(bodySchema: ZodSchema, paramsSchema: ZodSchema) {
  return validate({ body: bodySchema, params: paramsSchema });
}

/**
 * 组合校验：Query + Params
 */
export function validateQueryAndParams(querySchema: ZodSchema, paramsSchema: ZodSchema) {
  return validate({ query: querySchema, params: paramsSchema });
}
