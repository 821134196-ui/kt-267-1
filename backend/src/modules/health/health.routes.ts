import { Router, Request, Response, NextFunction } from 'express';
import {
  requireAuth,
  requireTeacher,
  requirePrincipal,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateParentChildAccess,
  validateTeacherClassAccess,
  validate,
  validateBody,
  validateQuery,
  validateParams,
  validateBodyAndParams,
} from '../../common/middleware';
import { Response } from '../../common/utils/response';
import {
  CreateCheckupSchema,
  UpdateCheckupSchema,
  CheckupQuerySchema,
  CreateMedicationSchema,
  UpdateMedicationSchema,
  MedicationQuerySchema,
  AdministerMedicationSchema,
  CreateIncidentSchema,
  UpdateIncidentSchema,
  IncidentQuerySchema,
  CreateReminderSchema,
  UpdateReminderSchema,
  CreateGrowthRecordSchema,
  GrowthQuerySchema,
  HealthIdParamSchema,
  ReminderStatus,
  ReminderType,
} from './health.dto';
import * as healthService from './health.service';
import { Role } from '../../common/types';

const router = Router();
const API_PREFIX = '/api/v1/health';

/**
 * ========== 晨午检记录路由 ==========
 */

/**
 * 晨午检记录列表查询
 * GET /api/v1/health/checkups
 */
router.get(
  `${API_PREFIX}/checkups`,
  requireAuth,
  dataScopeIsolation,
  validateQuery(CheckupQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await healthService.queryCheckupList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '晨午检记录查询成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 获取晨午检记录详情
 * GET /api/v1/health/checkups/:id
 */
router.get(
  `${API_PREFIX}/checkups/:id`,
  requireAuth,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.getCheckupDetail(req, req.params.id);
      res.json(Response.success(record, '晨午检记录获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 创建晨午检记录
 * POST /api/v1/health/checkups
 */
router.post(
  `${API_PREFIX}/checkups`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(CreateCheckupSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.addCheckupRecord(req, req.body);
      res.status(201).json(Response.success(record, '晨午检记录创建成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 修改晨午检记录
 * PUT /api/v1/health/checkups/:id
 */
router.put(
  `${API_PREFIX}/checkups/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBodyAndParams(UpdateCheckupSchema, HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.modifyCheckupRecord(req, req.params.id, req.body);
      res.json(Response.success(record, '晨午检记录更新成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 删除晨午检记录
 * DELETE /api/v1/health/checkups/:id
 */
router.delete(
  `${API_PREFIX}/checkups/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await healthService.removeCheckupRecord(req, req.params.id);
      res.json(Response.success(null, '晨午检记录删除成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * ========== 喂药记录路由 ==========
 */

/**
 * 喂药记录列表查询
 * GET /api/v1/health/medications
 */
router.get(
  `${API_PREFIX}/medications`,
  requireAuth,
  dataScopeIsolation,
  validateQuery(MedicationQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await healthService.queryMedicationList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '喂药记录查询成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 获取喂药记录详情
 * GET /api/v1/health/medications/:id
 */
router.get(
  `${API_PREFIX}/medications/:id`,
  requireAuth,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.getMedicationDetail(req, req.params.id);
      res.json(Response.success(record, '喂药记录获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 创建喂药记录
 * POST /api/v1/health/medications
 */
router.post(
  `${API_PREFIX}/medications`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(CreateMedicationSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.addMedicationRecord(req, req.body);
      res.status(201).json(Response.success(record, '喂药记录创建成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 修改喂药记录
 * PUT /api/v1/health/medications/:id
 */
router.put(
  `${API_PREFIX}/medications/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBodyAndParams(UpdateMedicationSchema, HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.modifyMedicationRecord(req, req.params.id, req.body);
      res.json(Response.success(record, '喂药记录更新成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 删除喂药记录
 * DELETE /api/v1/health/medications/:id
 */
router.delete(
  `${API_PREFIX}/medications/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await healthService.removeMedicationRecord(req, req.params.id);
      res.json(Response.success(null, '喂药记录删除成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 执行喂药操作（标记某次喂药已完成）
 * POST /api/v1/health/medications/:id/logs/:logId/administer
 */
router.post(
  `${API_PREFIX}/medications/:id/logs/:logId/administer`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(AdministerMedicationSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.markMedicationAdministered(
        req,
        req.params.id,
        req.params.logId,
        req.body
      );
      res.json(Response.success(record, '喂药操作记录成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * ========== 异常事件路由 ==========
 */

/**
 * 异常事件列表查询
 * GET /api/v1/health/incidents
 */
router.get(
  `${API_PREFIX}/incidents`,
  requireAuth,
  dataScopeIsolation,
  validateQuery(IncidentQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await healthService.queryIncidentList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '异常事件查询成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 获取异常事件详情
 * GET /api/v1/health/incidents/:id
 */
router.get(
  `${API_PREFIX}/incidents/:id`,
  requireAuth,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.getIncidentDetail(req, req.params.id);
      res.json(Response.success(record, '异常事件获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 创建异常事件
 * POST /api/v1/health/incidents
 */
router.post(
  `${API_PREFIX}/incidents`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(CreateIncidentSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.addIncidentRecord(req, req.body);
      res.status(201).json(Response.success(record, '异常事件上报成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 修改异常事件
 * PUT /api/v1/health/incidents/:id
 */
router.put(
  `${API_PREFIX}/incidents/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBodyAndParams(UpdateIncidentSchema, HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.modifyIncidentRecord(req, req.params.id, req.body);
      res.json(Response.success(record, '异常事件更新成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 删除异常事件
 * DELETE /api/v1/health/incidents/:id
 */
router.delete(
  `${API_PREFIX}/incidents/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await healthService.removeIncidentRecord(req, req.params.id);
      res.json(Response.success(null, '异常事件删除成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * ========== 健康提醒路由 ==========
 */

/**
 * 健康提醒列表查询
 * GET /api/v1/health/reminders
 */
router.get(
  `${API_PREFIX}/reminders`,
  requireAuth,
  dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { childId, status, type, startDate, endDate } = req.query;
      const result = await healthService.queryReminderList(req, {
        childId: childId as string,
        status: status as ReminderStatus | undefined,
        type: type as ReminderType | undefined,
        startDate: startDate as string,
        endDate: endDate as string,
      });
      res.json(Response.success(result, '健康提醒查询成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 获取健康提醒详情
 * GET /api/v1/health/reminders/:id
 */
router.get(
  `${API_PREFIX}/reminders/:id`,
  requireAuth,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.getReminderDetail(req, req.params.id);
      res.json(Response.success(record, '健康提醒获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 创建健康提醒
 * POST /api/v1/health/reminders
 */
router.post(
  `${API_PREFIX}/reminders`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(CreateReminderSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.addReminder(req, req.body);
      res.status(201).json(Response.success(record, '健康提醒创建成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 修改健康提醒
 * PUT /api/v1/health/reminders/:id
 */
router.put(
  `${API_PREFIX}/reminders/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBodyAndParams(UpdateReminderSchema, HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.modifyReminder(req, req.params.id, req.body);
      res.json(Response.success(record, '健康提醒更新成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 标记健康提醒完成
 * POST /api/v1/health/reminders/:id/complete
 */
router.post(
  `${API_PREFIX}/reminders/:id/complete`,
  requireAuth,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.markReminderCompleted(req, req.params.id);
      res.json(Response.success(record, '健康提醒已标记完成'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 删除健康提醒
 * DELETE /api/v1/health/reminders/:id
 */
router.delete(
  `${API_PREFIX}/reminders/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateParams(HealthIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await healthService.removeReminder(req, req.params.id);
      res.json(Response.success(null, '健康提醒删除成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * ========== 生长发育记录路由 ==========
 */

/**
 * 生长记录列表查询
 * GET /api/v1/health/growth
 */
router.get(
  `${API_PREFIX}/growth`,
  requireAuth,
  dataScopeIsolation,
  validateQuery(GrowthQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { childId, startDate, endDate } = req.query;
      const records = await healthService.queryGrowthRecords(
        req,
        childId as string,
        startDate as string,
        endDate as string
      );
      res.json(Response.success(records, '生长记录查询成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 创建生长记录
 * POST /api/v1/health/growth
 */
router.post(
  `${API_PREFIX}/growth`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(CreateGrowthRecordSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const record = await healthService.addGrowthRecord(req, req.body);
      res.status(201).json(Response.success(record, '生长记录创建成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 获取生长曲线数据（包含WHO标准百分位参考线）
 * GET /api/v1/health/growth/chart
 */
router.get(
  `${API_PREFIX}/growth/chart`,
  requireAuth,
  dataScopeIsolation,
  validateQuery(GrowthQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { childId } = req.query;
      const childMap: Record<string, { name: string; gender: 'MALE' | 'FEMALE'; birth: string }> = {
        'child-001': { name: '张小宝', gender: 'MALE', birth: '2023-01-15' },
        'child-002': { name: '李小美', gender: 'FEMALE', birth: '2023-03-20' },
        'child-003': { name: '王小壮', gender: 'MALE', birth: '2022-11-10' },
        'child-004': { name: '赵小萌', gender: 'FEMALE', birth: '2023-02-28' },
        'child-005': { name: '孙小乐', gender: 'MALE', birth: '2022-09-05' },
        'child-006': { name: '周小悦', gender: 'FEMALE', birth: '2023-06-18' },
      };
      const info = childMap[childId as string] || {
        name: '孩子',
        gender: 'MALE',
        birth: '2023-01-01',
      };
      const chartData = await healthService.getGrowthChart(
        req,
        childId as string,
        info.name,
        info.gender,
        info.birth
      );
      res.json(Response.success(chartData, '生长曲线数据获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * ========== 健康概览与统计路由 ==========
 */

/**
 * 获取指定孩子的健康概览（首页卡片用）
 * GET /api/v1/health/overview/:childId
 */
router.get(
  `${API_PREFIX}/overview/:childId`,
  requireAuth,
  dataScopeIsolation,
  validateParentChildAccess('childId'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const overview = await healthService.getChildHealthOverviewService(req, req.params.childId);
      res.json(Response.success(overview, '孩子健康概览获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

/**
 * 获取健康统计数据（园长端/教师端看板用）
 * GET /api/v1/health/statistics
 */
router.get(
  `${API_PREFIX}/statistics`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { startDate, endDate } = req.query;
      const today = new Date().toISOString().split('T')[0];
      const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
      const stats = await healthService.getHealthStatisticsService(
        req,
        (startDate as string) || weekAgo,
        (endDate as string) || today
      );
      res.json(Response.success(stats, '健康统计数据获取成功'));
    } catch (err) {
      next(err);
    }
  }
);

export default router;
