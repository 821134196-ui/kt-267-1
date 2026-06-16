/**
 * 档案模块 路由层 (Routes)
 * 定义园所、班级、婴幼儿、教师档案相关的API路由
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
  UpdateKindergartenSchema,
  CreateClassSchema,
  UpdateClassSchema,
  ClassQuerySchema,
  CreateChildSchema,
  UpdateChildSchema,
  ChildQuerySchema,
  AddGuardianSchema,
  AddAllergenSchema,
  AddMedicationNoteSchema,
  CreateTeacherSchema,
  UpdateTeacherSchema,
  TeacherQuerySchema,
} from './archive.dto';
import {
  getKindergartenInfo,
  updateKindergartenInfo,
  getClasses,
  getClassDetail,
  createNewClass,
  updateExistingClass,
  deleteExistingClass,
  getClassChildrenList,
  getChildren,
  getChildDetail,
  createNewChild,
  updateExistingChild,
  addChildGuardian,
  removeChildGuardian,
  addChildAllergen,
  removeChildAllergen,
  addChildMedicationNote,
  removeChildMedicationNote,
  getTeachers,
  getTeacherDetail,
  createNewTeacher,
  updateExistingTeacher,
} from './archive.service';

const router = Router();
const API_PREFIX = '/api/v1/archive';

const idParamSchema = z.object({ id: z.string().min(1, 'ID不能为空') });
const doubleIdParamSchema = z.object({
  id: z.string().min(1),
  gid: z.string().min(1),
});

/**
 * 园所相关路由
 */
router.get(
  `${API_PREFIX}/kindergarten`,
  requireAuth,
  requireAllRoles,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await getKindergartenInfo();
      res.json(success(result, '获取园所信息成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  `${API_PREFIX}/kindergarten`,
  requireAuth,
  requirePrincipal,
  validateBody(UpdateKindergartenSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await updateKindergartenInfo(req.body);
      res.json(success(result, '更新园所信息成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * 班级相关路由
 */
router.get(
  `${API_PREFIX}/classes`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  (req, _res, next) => {
    try {
      ClassQuerySchema.parse(req.query);
      next();
    } catch (error) {
      next(error);
    }
  },
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = ClassQuerySchema.parse(req.query);
      const result = await getClasses({
        ...params,
        classIds: req.dataScope?.classIds,
      });
      res.json(paginatedSuccess(result.list, result.total, result.page, result.pageSize));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/classes`,
  requireAuth,
  requirePrincipal,
  validateBody(CreateClassSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await createNewClass(req.body);
      res.json(success(result, '创建班级成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  `${API_PREFIX}/classes/:id`,
  requireAuth,
  requirePrincipal,
  validateBody(UpdateClassSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await updateExistingClass(req.params.id, req.body);
      res.json(success(result, '更新班级成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  `${API_PREFIX}/classes/:id`,
  requireAuth,
  requirePrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      await deleteExistingClass(req.params.id);
      res.json(success(null, '删除班级成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  `${API_PREFIX}/classes/:id/children`,
  requireAuth,
  requireTeacherOrPrincipal,
  dataScopeIsolation,
  validateTeacherClassAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await getClassChildrenList(req.params.id);
      res.json(success(result, '获取班级婴幼儿列表成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * 婴幼儿档案相关路由
 */
router.get(
  `${API_PREFIX}/children`,
  requireAuth,
  requireAllRoles,
  dataScopeIsolation,
  (req, _res, next) => {
    try {
      ChildQuerySchema.parse(req.query);
      next();
    } catch (error) {
      next(error);
    }
  },
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = ChildQuerySchema.parse(req.query);
      const result = await getChildren({
        ...params,
        childIds: req.dataScope?.childIds,
      });
      res.json(paginatedSuccess(result.list, result.total, result.page, result.pageSize));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/children`,
  requireAuth,
  requirePrincipal,
  validateBody(CreateChildSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await createNewChild(req.body);
      res.json(success(result, '创建婴幼儿档案成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  `${API_PREFIX}/children/:id`,
  requireAuth,
  requireAllRoles,
  dataScopeIsolation,
  validateParentChildAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await getChildDetail(req.params.id, req.user!.role, req.dataScope?.childIds);
      res.json(success(result, '获取婴幼儿详情成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  `${API_PREFIX}/children/:id`,
  requireAuth,
  requirePrincipal,
  validateBody(UpdateChildSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await updateExistingChild(req.params.id, req.body);
      res.json(success(result, '更新婴幼儿档案成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/children/:id/guardians`,
  requireAuth,
  requirePrincipal,
  validateBody(AddGuardianSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await addChildGuardian(req.params.id, req.body);
      res.json(success(result, '添加监护人成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  `${API_PREFIX}/children/:id/guardians/:gid`,
  requireAuth,
  requirePrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      doubleIdParamSchema.parse(req.params);
      await removeChildGuardian(req.params.id, req.params.gid);
      res.json(success(null, '移除监护人成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/children/:id/allergens`,
  requireAuth,
  requireTeacherOrPrincipal,
  validateBody(AddAllergenSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await addChildAllergen(req.params.id, req.body);
      res.json(success(result, '添加过敏原成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  `${API_PREFIX}/children/:id/allergens/:aid`,
  requireAuth,
  requireTeacherOrPrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      doubleIdParamSchema.parse(req.params);
      await removeChildAllergen(req.params.id, req.params.gid);
      res.json(success(null, '移除过敏原成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/children/:id/medication-notes`,
  requireAuth,
  requireTeacherOrPrincipal,
  validateBody(AddMedicationNoteSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await addChildMedicationNote(req.params.id, req.body);
      res.json(success(result, '添加用药须知成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.delete(
  `${API_PREFIX}/children/:id/medication-notes/:mid`,
  requireAuth,
  requireTeacherOrPrincipal,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      doubleIdParamSchema.parse(req.params);
      await removeChildMedicationNote(req.params.id, req.params.mid);
      res.json(success(null, '删除用药须知成功'));
    } catch (error) {
      next(error);
    }
  }
);

/**
 * 教师档案相关路由
 */
router.get(
  `${API_PREFIX}/teachers`,
  requireAuth,
  requirePrincipal,
  (req, _res, next) => {
    try {
      TeacherQuerySchema.parse(req.query);
      next();
    } catch (error) {
      next(error);
    }
  },
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = TeacherQuerySchema.parse(req.query);
      const result = await getTeachers(params);
      res.json(paginatedSuccess(result.list, result.total, result.page, result.pageSize));
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  `${API_PREFIX}/teachers`,
  requireAuth,
  requirePrincipal,
  validateBody(CreateTeacherSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await createNewTeacher(req.body);
      res.json(success(result, '创建教师账号成功'));
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  `${API_PREFIX}/teachers/:id`,
  requireAuth,
  requirePrincipal,
  validateBody(UpdateTeacherSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      idParamSchema.parse(req.params);
      const result = await updateExistingTeacher(req.params.id, req.body);
      res.json(success(result, '更新教师信息成功'));
    } catch (error) {
      next(error);
    }
  }
);

export default router;
export { API_PREFIX as ARCHIVE_API_PREFIX };
