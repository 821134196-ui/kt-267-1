import { Router, Request, Response, NextFunction } from 'express';
import {
  requireAuth, requirePrincipal, requireTeacherOrPrincipal,
  dataScopeIsolation, validateQuery, validateParams, validateBody,
} from '../../common/middleware';
import * as Resp from '../../common/utils/response';
import * as service from './stats.service';
import {
  DashboardQuerySchema, StatisticsQuerySchema, NotificationQuerySchema,
  PushNotificationSchema, ExportReportSchema, NotificationIdSchema,
} from './stats.dto';

const router = Router();
const API_PREFIX = '/api/v1/stats';

router.get(`${API_PREFIX}/dashboard/kpi`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateQuery(DashboardQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchDashboardKpi(req, req.query as any);
      res.json(Resp.Response.success(data, '看板KPI获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/attendance/trend`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateQuery(StatisticsQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchAttendanceTrend(req, req.query as any);
      res.json(Resp.Response.success(data, '出勤率趋势获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/attendance/rank`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const date = (req.query.date as string) || new Date().toISOString().split('T')[0];
      const data = await service.fetchClassAttendanceRank(req, date);
      res.json(Resp.Response.success(data, '班级出勤排名获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/care/summary`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateQuery(StatisticsQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchCareRecordStats(req, req.query as any);
      res.json(Resp.Response.success(data, '照护统计获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/health/risks`, requireAuth, dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchHealthRiskList(req);
      res.json(Resp.Response.success(data, '健康预警列表获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/notifications`, requireAuth, dataScopeIsolation, validateQuery(NotificationQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchNotificationList(req, req.query as any);
      res.json(Resp.Response.paginatedSuccess(data, '通知列表获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/notifications/:id`, requireAuth, dataScopeIsolation, validateParams(NotificationIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchNotificationDetail(req, req.params.id);
      res.json(Resp.Response.success(data, '通知详情获取成功'));
    } catch (err) { next(err); }
  }
);

router.post(`${API_PREFIX}/notifications/push`, requireAuth, requireTeacherOrPrincipal, validateBody(PushNotificationSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.sendPushNotification(req, req.body);
      res.status(201).json(Resp.Response.success(data, '通知推送成功'));
    } catch (err) { next(err); }
  }
);

router.post(`${API_PREFIX}/export`, requireAuth, dataScopeIsolation, validateBody(ExportReportSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.requestExportReport(req, req.body);
      res.status(201).json(Resp.Response.success(data, '报表导出任务创建成功，请稍后在任务列表中下载'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/export/mine`, requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchMyExportTasks(req);
      res.json(Resp.Response.success(data, '导出任务列表获取成功'));
    } catch (err) { next(err); }
  }
);

router.get(`${API_PREFIX}/export/:id`, requireAuth, dataScopeIsolation, validateParams(NotificationIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.fetchExportTaskDetail(req, req.params.id);
      res.json(Resp.Response.success(data, '导出任务详情获取成功'));
    } catch (err) { next(err); }
  }
);

router.post(`${API_PREFIX}/jobs/daily-push`, requireAuth, requirePrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const date = req.body?.date;
      const data = await service.triggerDailyPush(req, date);
      res.json(Resp.Response.success(data, '每日推送任务已执行'));
    } catch (err) { next(err); }
  }
);

export default router;
