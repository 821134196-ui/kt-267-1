import { Request } from 'express';
import * as repo from './interaction.repo';
import { DataScope, PaginatedData, Role } from '../../common/types';
import { NotFoundError, ForbiddenError, BadRequestError, ConflictError } from '../../common/errors';
import {
  Album, AlbumPhoto, Notice, LeaveApplication, PickupAuthorization,
  Survey, SurveyResponse, SurveyStatistics, LeaveStatus, SurveyStatus,
  CreateAlbumInput, UpdateAlbumInput, UploadPhotoInput, AlbumQueryInput,
  CreateNoticeInput, UpdateNoticeInput, NoticeQueryInput, NoticeConfirmInput,
  CreateLeaveInput, UpdateLeaveInput, LeaveReviewInput, LeaveQueryInput,
  CreatePickupAuthInput, UpdatePickupAuthInput, PickupAuthQueryInput,
  CreateSurveyInput, UpdateSurveyInput, SubmitSurveyInput, SurveyQueryInput,
} from './interaction.dto';

const getDataScope = (req: Request): DataScope => req.dataScope || {};
const getUserId = (req: Request): string => req.user?.userId || '';
const getUserName = (req: Request): string => req.user?.username || '';
const getUserRole = (req: Request): Role => req.user?.role || Role.PARENT;
const validateChildAccess = (childId: string, scope: DataScope) => {
  if (scope.childIds && scope.childIds.length > 0 && !scope.childIds.includes(childId)) {
    throw new ForbiddenError('无权访问该孩子的数据');
  }
};

/** 相册 */
export async function queryAlbumList(req: Request, query: AlbumQueryInput): Promise<PaginatedData<Album>> {
  return repo.getAlbumList(query, getDataScope(req));
}
export async function getAlbumDetail(req: Request, id: string): Promise<Album> {
  const album = await repo.getAlbumById(id);
  if (!album) throw new NotFoundError('相册不存在');
  const scope = getDataScope(req);
  if (album.classId && scope.classIds?.length && !scope.classIds.includes(album.classId)) {
    throw new ForbiddenError('无权访问该班级相册');
  }
  return album;
}
export async function addAlbum(req: Request, input: CreateAlbumInput): Promise<Album> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权创建相册');
  return repo.createAlbum(input, getUserId(req), getUserName(req));
}
export async function addPhoto(req: Request, input: UploadPhotoInput): Promise<AlbumPhoto> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权上传照片');
  const album = await repo.getAlbumById(input.albumId);
  if (!album) throw new NotFoundError('相册不存在');
  return repo.uploadPhoto(input, getUserId(req), getUserName(req));
}
export async function removePhoto(req: Request, albumId: string, photoId: string): Promise<void> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权删除照片');
  const success = await repo.deletePhoto(albumId, photoId);
  if (!success) throw new NotFoundError('照片不存在');
}

/** 公告 */
export async function queryNoticeList(req: Request, query: NoticeQueryInput): Promise<PaginatedData<Notice>> {
  return repo.getNoticeList(query, getDataScope(req));
}
export async function getNoticeDetail(req: Request, id: string): Promise<Notice> {
  const notice = await repo.getNoticeById(id);
  if (!notice) throw new NotFoundError('公告不存在');
  return notice;
}
export async function addNotice(req: Request, input: CreateNoticeInput): Promise<Notice> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权发布公告');
  return repo.createNotice(input, getUserId(req), getUserName(req));
}
export async function confirmNotice(req: Request, id: string, input: NoticeConfirmInput): Promise<void> {
  const success = await repo.confirmNotice(id, getUserId(req), getUserName(req), getUserRole(req) as string, input);
  if (!success) throw new NotFoundError('公告不存在');
}
export async function removeNotice(req: Request, id: string): Promise<void> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权删除公告');
  const success = await repo.deleteNotice(id);
  if (!success) throw new NotFoundError('公告不存在');
}

/** 请假 */
export async function queryLeaveList(req: Request, query: LeaveQueryInput): Promise<PaginatedData<LeaveApplication>> {
  return repo.getLeaveList(query, getDataScope(req));
}
export async function getLeaveDetail(req: Request, id: string): Promise<LeaveApplication> {
  const leave = await repo.getLeaveById(id);
  if (!leave) throw new NotFoundError('请假申请不存在');
  validateChildAccess(leave.childId, getDataScope(req));
  return leave;
}
export async function applyLeave(req: Request, input: CreateLeaveInput): Promise<LeaveApplication> {
  validateChildAccess(input.childId, getDataScope(req));
  if (input.startDate > input.endDate) throw new BadRequestError('开始日期不能晚于结束日期');
  return repo.createLeave(input, getUserId(req), getUserName(req));
}
export async function reviewLeave(req: Request, id: string, input: LeaveReviewInput): Promise<LeaveApplication> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权审批请假');
  const leave = await repo.getLeaveById(id);
  if (!leave) throw new NotFoundError('请假申请不存在');
  if (leave.status !== LeaveStatus.PENDING) throw new ConflictError('该申请已处理，不可重复审批');
  const result = await repo.reviewLeave(id, input, getUserId(req), getUserName(req));
  if (!result) throw new NotFoundError('请假申请不存在');
  return result;
}
export async function cancelLeaveApply(req: Request, id: string): Promise<void> {
  const leave = await repo.getLeaveById(id);
  if (!leave) throw new NotFoundError('请假申请不存在');
  if (leave.appliedBy !== getUserId(req)) throw new ForbiddenError('只能取消自己提交的申请');
  const success = await repo.cancelLeave(id);
  if (!success) throw new ConflictError('该申请已审批，无法取消');
}

/** 接送授权 */
export async function queryPickupAuthList(req: Request, query: PickupAuthQueryInput): Promise<PaginatedData<PickupAuthorization>> {
  return repo.getPickupAuthList(query, getDataScope(req));
}
export async function addPickupAuth(req: Request, input: CreatePickupAuthInput): Promise<PickupAuthorization> {
  validateChildAccess(input.childId, getDataScope(req));
  if (input.endDate && input.startDate > input.endDate) {
    throw new BadRequestError('生效日期不能晚于失效日期');
  }
  return repo.createPickupAuth(input, getUserId(req), getUserName(req));
}
export async function modifyPickupAuth(req: Request, id: string, input: UpdatePickupAuthInput): Promise<PickupAuthorization> {
  const role = getUserRole(req);
  if (role === Role.TEACHER) throw new ForbiddenError('教师无权修改接送授权');
  const result = await repo.updatePickupAuth(id, input);
  if (!result) throw new NotFoundError('接送授权不存在');
  return result;
}
export async function revokePickupAuth(req: Request, id: string): Promise<void> {
  const success = await repo.revokePickupAuth(id);
  if (!success) throw new NotFoundError('接送授权不存在');
}

/** 问卷 */
export async function querySurveyList(req: Request, query: SurveyQueryInput): Promise<PaginatedData<Survey>> {
  return repo.getSurveyList(query, getDataScope(req));
}
export async function getSurveyDetail(req: Request, id: string): Promise<Survey> {
  const survey = await repo.getSurveyById(id);
  if (!survey) throw new NotFoundError('问卷不存在');
  return survey;
}
export async function addSurvey(req: Request, input: CreateSurveyInput): Promise<Survey> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权创建问卷');
  return repo.createSurvey(input, getUserId(req), getUserName(req));
}
export async function submitSurvey(req: Request, input: SubmitSurveyInput): Promise<SurveyResponse> {
  const result = await repo.submitSurveyResponse(
    input, getUserId(req), getUserName(req), getUserRole(req) as string
  );
  if (!result) throw new ConflictError('问卷不存在、已关闭或您已提交过答卷');
  return result;
}
export async function getSurveyStats(req: Request, id: string): Promise<SurveyStatistics> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权查看问卷统计');
  const stats = await repo.getSurveyStatistics(id);
  if (!stats) throw new NotFoundError('问卷不存在');
  return stats;
}
export async function removeSurvey(req: Request, id: string): Promise<void> {
  const role = getUserRole(req);
  if (role === Role.PARENT) throw new ForbiddenError('家长无权删除问卷');
  const success = await repo.deleteSurvey(id);
  if (!success) throw new NotFoundError('问卷不存在');
}
