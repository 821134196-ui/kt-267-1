import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import * as Sentry from '@sentry/node';
import * as Tracing from '@sentry/tracing';
import { ZodError } from 'zod';
import { config } from './common/config';
import { AppError, NotFoundError, InternalServerError, ErrorCode } from './common/errors';
import * as Resp from './common/utils/response';
import { Response as ApiResponse } from './common/utils/response';
import authRoutes from './modules/auth/auth.routes';
import archiveRoutes from './modules/archive/archive.routes';
import careRoutes from './modules/care/care.routes';
import healthRoutes from './modules/health/health.routes';
import interactionRoutes from './modules/interaction/interaction.routes';
import statsRoutes from './modules/stats/stats.routes';
import dailyPushScheduler from './modules/stats/jobs/daily-push';

const isProd = config.NODE_ENV === 'production';

export function createApp(): express.Express {
  const app = express();

  if (isProd && config.SENTRY_DSN) {
    Sentry.init({
      dsn: config.SENTRY_DSN,
      integrations: [
        new Sentry.Integrations.Http({ tracing: true }),
        new Tracing.Integrations.Express({ app }),
      ],
      tracesSampleRate: 0.5,
      environment: config.NODE_ENV,
    });
    app.use(Sentry.Handlers.requestHandler() as express.RequestHandler);
    app.use(Sentry.Handlers.tracingHandler() as express.RequestHandler);
  }

  app.use(helmet({
    contentSecurityPolicy: isProd ? undefined : false,
    crossOriginEmbedderPolicy: !isProd,
  }));

  app.use(cors({
    origin: config.CORS_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Trace-Id'],
    maxAge: 86400,
  }));

  app.use(express.json({
    limit: '10mb',
    verify: (req: any, res: any, buf: Buffer) => {
      req.rawBody = buf;
    },
  }));

  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  app.use(morgan(isProd ? 'combined' : 'dev'));

  const limiter = rateLimit({
    windowMs: config.RATE_LIMIT_WINDOW * 60 * 1000,
    max: config.RATE_LIMIT_MAX,
    message: Resp.Response.fail('请求过于频繁，请稍后再试', 429),
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.ip === '127.0.0.1' || req.ip === '::1',
  });
  app.use('/api', limiter);

  app.use('/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      timestamp: Date.now(),
      uptime: process.uptime(),
      version: config.APP_VERSION,
      environment: config.NODE_ENV,
    });
  });

  app.get('/api/v1/health', (_req: Request, res: Response) => {
    res.json(Resp.Response.success({
      status: 'ok',
      timestamp: Date.now(),
      uptime: process.uptime(),
      version: config.APP_VERSION,
      modules: ['auth', 'archive', 'care', 'health', 'interaction', 'stats'],
    }, '服务运行正常'));
  });

  app.use(authRoutes);
  app.use(archiveRoutes);
  app.use(careRoutes);
  app.use(healthRoutes);
  app.use(interactionRoutes);
  app.use(statsRoutes);

  app.use('*', (_req: Request, _res: Response, next: NextFunction) => {
    next(new NotFoundError(`请求的路由不存在: ${_req.method} ${_req.originalUrl}`));
  });

  app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
    const traceId = (req as any).headers['x-trace-id'] as string || `trace_${Date.now()}`;
    if (err instanceof SyntaxError && (err as any).type === 'entity.parse.failed') {
      return res.status(400).json(Resp.Response.fail(`请求体JSON解析失败: ${err.message}`, 400, traceId));
    }
    if (err instanceof ZodError) {
      const issues = err.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
      return res.status(400).json(Resp.Response.fail(`参数校验失败: ${issues}`, 400, traceId));
    }
    if (err instanceof AppError) {
      console.warn(`[AppError] ${err.code} ${err.message} (${req.method} ${req.originalUrl})`);
      return res.status(err.statusCode).json(Resp.Response.fail(
        err.message, err.statusCode, traceId, err.details
      ));
    }
    if (err && typeof err.code === 'number' && String(err.code).startsWith('23')) {
      console.warn(`[DB Error] ${err.code} - ${err.message || err.detail || ''}`);
      return res.status(409).json(Resp.Response.fail('数据冲突：存在重复或关联数据，请检查后重试', 409, traceId));
    }
    console.error('[UnhandledError]', err?.stack || err?.message || String(err));
    const status = err?.status || 500;
    const message = isProd ? '服务器内部错误，请稍后重试' : (err?.message || '服务器内部错误');
    return res.status(status).json(Resp.Response.fail(message, status, traceId));
  });

  if (isProd && config.SENTRY_DSN) {
    app.use(Sentry.Handlers.errorHandler() as express.ErrorRequestHandler);
  }

  return app;
}

export function startScheduledJobs(): void {
  if (config.ENABLE_DAILY_PUSH) {
    try {
      dailyPushScheduler.start();
    } catch (err) {
      console.error('[Scheduler] 每日推送任务启动失败:', err);
    }
  }
}

export function stopScheduledJobs(): void {
  dailyPushScheduler.stop();
}

export default createApp;
