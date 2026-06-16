/**
 * 照护记录模块 路由层 (Routes)
 */
import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  requireAuth,
  requirePrincipal,
  requireTeacherOrPrincipal,
  requireAllRoles,
} from '../../common/middleware/auth.middleware';
import { dataScopeIsolation, validateParentChildAccess, validateTeacherClassAccess } from '../../common/middleware/data-scope.middleware';
import { validateBody } from '../../common/middleware/validate.middleware';
import { success, paginatedSuccess } from '../../common/utils/response';
import {
  CreateCareRecordSchema,
  UpdateCareRecordSchema,
  BatchCareRecordSchema,
  CareRecordQuerySchema,
  CreateCareSchemaSchema,
  UpdateCareSchemaSchema,
} from './care.dto';
import {
  getRecords,
  getRecord,
  addRecord,
  addBatchRecords,
  modifyRecord,
  removeRecord,
  getClassSummary,
  getChildTimeline,
  listSchemas,
  addSchema,
  modifySchema,
} from './care.service';

const router = Router();
const API_PREFIX = '/api/v1/care';
const idSchema = z.object({ id: z.string().min(1) });

router.get(
  `${API_PREFIX}/schemas`,
  requireAuth,
  requireAllRoles,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const enabledOnly = req.query.enabledOnly === 'true';
      const result = await listSchemas(enabledOnly);
      res.json(success(result, '获取记录类型成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/schemas`,
  requireAuth,
  requirePrincipal,
  validateBody(CreateCareSchemaSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await addSchema(req.body);
      res.json(success(result, '创建记录类型成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  `${API_PREFIX}/schemas/:id`,
  requireAuth,
  requirePrincipal,
  validateBody(UpdateCareSchemaSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idSchema.parse(req.params);
      const result = await modifySchema(req.params.id, req.body);
      res.json(success(result, '更新记录类型成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  `${API_PREFIX}/records`,
  requireAuth,
  requireAllRoles,
  dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = CareRecordQuerySchema.parse(req.query);
      const result = await getRecords({
        ...params,
        childIds: req.dataScope?.childIds,
        classIds: req.dataScope?.classIds,
      });
      res.json(paginatedSuccess(result.list, result.total, result.page, result.pageSize));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/records`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(CreateCareRecordSchema),
  validateTeacherClassAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const teacherId = req.user!.teacherId || 'teacher-001';
      const result = await addRecord(req.body, teacherId);
      res.json(success(result, '创建照护记录成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/records/batch`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateBody(BatchCareRecordSchema),
  validateTeacherClassAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const teacherId = req.user!.teacherId || 'teacher-001';
      const result = await addBatchRecords(req.body, teacherId);
      res.json(success(result, `批量创建${result.count}条照护记录成功`));
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  `${API_PREFIX}/records/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  validateBody(UpdateCareRecordSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idSchema.parse(req.params);
      const teacherId = req.user!.teacherId || 'teacher-001';
      const result = await modifyRecord(req.params.id, req.body, teacherId, req.user!.role);
      res.json(success(result, '更新照护记录成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  `${API_PREFIX}/records/:id`,
  requireAuth,
  requireTeacherOrPrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idSchema.parse(req.params);
      const teacherId = req.user!.teacherId || 'teacher-001';
      await removeRecord(req.params.id, teacherId, req.user!.role);
      res.json(success(null, '删除照护记录成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  `${API_PREFIX}/records/:id`,
  requireAuth,
  requireAllRoles,
  dataScopeIsolation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idSchema.parse(req.params);
      const result = await getRecord(
        req.params.id,
        req.user!.role,
        req.dataScope?.childIds,
        req.dataScope?.classIds
      );
      res.json(success(result, '获取照护记录成功'));
    } catch (error) {
      next(error);
    }
  }
);

const summaryParamsSchema = z.object({
  classId: z.string().min(1),
  date: z.string().min(1),
});

router.get(
  `${API_PREFIX}/daily-summary/:classId/:date`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateTeacherClassAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      summaryParamsSchema.parse(req.params);
      const result = await getClassSummary(
        req.params.classId,
        req.params.date,
        req.user!.role,
        req.dataScope?.classIds
      );
      res.json(success(result, '获取班级照护汇总成功'));
    } catch (error) {
      next(error);
    }
  }
);

const timelineParamsSchema = z.object({
  childId: z.string().min(1),
  date: z.string().min(1),
});

router.get(
  `${API_PREFIX}/child-daily/:childId/:date`,
  requireAuth,
  requireAllRoles,
  dataScopeIsolation,
  validateParentChildAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      timelineParamsSchema.parse(req.params);
      const result = await getChildTimeline(
        req.params.childId,
        req.params.date,
        req.user!.role,
        req.dataScope?.childIds
      );
      res.json(success(result, '获取孩子日报成功'));
    } catch (error) {
      next(error);
    }
  }
);

export default router;
export { API_PREFIX as CARE_API_PREFIX };
