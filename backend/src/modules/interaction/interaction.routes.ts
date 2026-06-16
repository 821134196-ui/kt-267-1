import { Router, Request, Response, NextFunction } from 'express';
import {
  requireAuth, requireTeacherOrPrincipal, dataScopeIsolation,
  validateParentChildAccess, validateQuery, validateParams,
  validateBody, validateBodyAndParams,
} from '../../common/middleware';
import { Response } from '../../common/utils/response';
import * as service from './interaction.service';
import {
  CreateAlbumSchema, UpdateAlbumSchema, UploadPhotoSchema, AlbumQuerySchema,
  PhotoIdParamSchema, CreateNoticeSchema, NoticeQuerySchema, NoticeConfirmSchema,
  CreateLeaveSchema, LeaveReviewSchema, LeaveQuerySchema,
  CreatePickupAuthSchema, UpdatePickupAuthSchema, PickupAuthQuerySchema,
  CreateSurveySchema, SubmitSurveySchema, SurveyQuerySchema,
  InteractionIdParamSchema,
} from './interaction.dto';

const router = Router();
const API_PREFIX = '/api/v1/interaction';

/** 相册 */
router.get(`${API_PREFIX}/albums`, requireAuth, dataScopeIsolation, validateQuery(AlbumQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.queryAlbumList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '相册列表获取成功'));
    } catch (err) { next(err); }
  }
);
router.get(`${API_PREFIX}/albums/:id`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const album = await service.getAlbumDetail(req, req.params.id);
      res.json(Response.success(album, '相册详情获取成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/albums`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateBody(CreateAlbumSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const album = await service.addAlbum(req, req.body);
      res.status(201).json(Response.success(album, '相册创建成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/photos`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateBody(UploadPhotoSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const photo = await service.addPhoto(req, req.body);
      res.status(201).json(Response.success(photo, '照片上传成功'));
    } catch (err) { next(err); }
  }
);
router.delete(`${API_PREFIX}/albums/:albumId/photos/:photoId`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateParams(PhotoIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.removePhoto(req, req.params.albumId, req.params.photoId);
      res.json(Response.success(null, '照片删除成功'));
    } catch (err) { next(err); }
  }
);

/** 公告 */
router.get(`${API_PREFIX}/notices`, requireAuth, dataScopeIsolation, validateQuery(NoticeQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.queryNoticeList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '公告列表获取成功'));
    } catch (err) { next(err); }
  }
);
router.get(`${API_PREFIX}/notices/:id`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const notice = await service.getNoticeDetail(req, req.params.id);
      res.json(Response.success(notice, '公告详情获取成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/notices`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateBody(CreateNoticeSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const notice = await service.addNotice(req, req.body);
      res.status(201).json(Response.success(notice, '公告发布成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/notices/:id/confirm`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema), validateBody(NoticeConfirmSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.confirmNotice(req, req.params.id, req.body);
      res.json(Response.success(null, '确认已收到'));
    } catch (err) { next(err); }
  }
);
router.delete(`${API_PREFIX}/notices/:id`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.removeNotice(req, req.params.id);
      res.json(Response.success(null, '公告删除成功'));
    } catch (err) { next(err); }
  }
);

/** 请假 */
router.get(`${API_PREFIX}/leaves`, requireAuth, dataScopeIsolation, validateQuery(LeaveQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.queryLeaveList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '请假记录获取成功'));
    } catch (err) { next(err); }
  }
);
router.get(`${API_PREFIX}/leaves/:id`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leave = await service.getLeaveDetail(req, req.params.id);
      res.json(Response.success(leave, '请假详情获取成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/leaves`, requireAuth, dataScopeIsolation, validateBody(CreateLeaveSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leave = await service.applyLeave(req, req.body);
      res.status(201).json(Response.success(leave, '请假申请提交成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/leaves/:id/review`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateParams(InteractionIdParamSchema), validateBody(LeaveReviewSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leave = await service.reviewLeave(req, req.params.id, req.body);
      res.json(Response.success(leave, '审批完成'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/leaves/:id/cancel`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.cancelLeaveApply(req, req.params.id);
      res.json(Response.success(null, '请假申请已取消'));
    } catch (err) { next(err); }
  }
);

/** 接送授权 */
router.get(`${API_PREFIX}/pickup-auths`, requireAuth, dataScopeIsolation, validateQuery(PickupAuthQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.queryPickupAuthList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '接送授权列表获取成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/pickup-auths`, requireAuth, dataScopeIsolation, validateBody(CreatePickupAuthSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = await service.addPickupAuth(req, req.body);
      res.status(201).json(Response.success(auth, '接送授权创建成功'));
    } catch (err) { next(err); }
  }
);
router.put(`${API_PREFIX}/pickup-auths/:id`, requireAuth, dataScopeIsolation, validateBodyAndParams(UpdatePickupAuthSchema, InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = await service.modifyPickupAuth(req, req.params.id, req.body);
      res.json(Response.success(auth, '接送授权更新成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/pickup-auths/:id/revoke`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.revokePickupAuth(req, req.params.id);
      res.json(Response.success(null, '接送授权已撤销'));
    } catch (err) { next(err); }
  }
);

/** 问卷 */
router.get(`${API_PREFIX}/surveys`, requireAuth, dataScopeIsolation, validateQuery(SurveyQuerySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.querySurveyList(req, req.query as any);
      res.json(Response.paginatedSuccess(result, '问卷列表获取成功'));
    } catch (err) { next(err); }
  }
);
router.get(`${API_PREFIX}/surveys/:id`, requireAuth, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const survey = await service.getSurveyDetail(req, req.params.id);
      res.json(Response.success(survey, '问卷详情获取成功'));
    } catch (err) { next(err); }
  }
);
router.get(`${API_PREFIX}/surveys/:id/statistics`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const stats = await service.getSurveyStats(req, req.params.id);
      res.json(Response.success(stats, '问卷统计获取成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/surveys`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateBody(CreateSurveySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const survey = await service.addSurvey(req, req.body);
      res.status(201).json(Response.success(survey, '问卷创建成功'));
    } catch (err) { next(err); }
  }
);
router.post(`${API_PREFIX}/surveys/submit`, requireAuth, dataScopeIsolation, validateBody(SubmitSurveySchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const answer = await service.submitSurvey(req, req.body);
      res.status(201).json(Response.success(answer, '问卷提交成功，感谢您的参与！'));
    } catch (err) { next(err); }
  }
);
router.delete(`${API_PREFIX}/surveys/:id`, requireAuth, requireTeacherOrPrincipal, dataScopeIsolation, validateParams(InteractionIdParamSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.removeSurvey(req, req.params.id);
      res.json(Response.success(null, '问卷删除成功'));
    } catch (err) { next(err); }
  }
);

export default router;
