import { Request } from 'express';
import {
  CheckupRecord,
  MedicationRecord,
  IncidentRecord,
  HealthReminder,
  GrowthRecord,
  GrowthChartData,
  ChildHealthOverview,
  HealthStatistics,
  CreateCheckupInput,
  UpdateCheckupInput,
  CheckupQueryInput,
  CreateMedicationInput,
  UpdateMedicationInput,
  MedicationQueryInput,
  AdministerMedicationInput,
  CreateIncidentInput,
  UpdateIncidentInput,
  IncidentQueryInput,
  CreateReminderInput,
  UpdateReminderInput,
  CreateGrowthRecordInput,
  GrowthQueryInput,
  ReminderStatus,
  ReminderType,
} from './health.dto';
import * as healthRepo from './health.repo';
import { NotFoundError, ForbiddenError, BadRequestError, ConflictError } from '../../common/errors';
import { DataScope, PaginatedData, Role } from '../../common/types';

/**
 * 获取当前用户的数据范围
 */
function getDataScope(req: Request): DataScope {
  return req.dataScope || {};
}

/**
 * 获取当前用户ID
 */
function getCurrentUserId(req: Request): string {
  return req.user?.userId || '';
}

/**
 * 获取当前用户名称
 */
function getCurrentUserName(req: Request): string {
  return req.user?.username || '';
}

/**
 * 获取当前用户角色
 */
function getCurrentUserRole(req: Request): Role {
  return req.user?.role || Role.PARENT;
}

/**
 * 获取当前教师ID
 */
function getCurrentTeacherId(req: Request): string | undefined {
  return (req.user as any)?.teacherId;
}

/**
 * 校验家长是否有权限访问该孩子数据
 */
function validateChildAccess(childId: string, dataScope: DataScope): void {
  if (dataScope.childIds && dataScope.childIds.length > 0) {
    if (!dataScope.childIds.includes(childId)) {
      throw new ForbiddenError('无权访问该孩子的健康数据');
    }
  }
}

/**
 * 校验教师是否有权限访问该班级数据
 */
function validateClassAccess(classId: string | undefined, dataScope: DataScope): void {
  if (classId && dataScope.classIds && dataScope.classIds.length > 0) {
    if (!dataScope.classIds.includes(classId)) {
      throw new ForbiddenError('无权访问该班级的健康数据');
    }
  }
}

/**
 * ========== 晨午检 Service 函数 ==========
 */

/**
 * 查询晨午检记录列表
 */
export async function queryCheckupList(
  req: Request,
  query: CheckupQueryInput
): Promise<PaginatedData<CheckupRecord>> {
  const dataScope = getDataScope(req);
  return healthRepo.getCheckupList(query, dataScope);
}

/**
 * 获取晨午检记录详情
 */
export async function getCheckupDetail(req: Request, id: string): Promise<CheckupRecord> {
  const record = await healthRepo.getCheckupById(id);
  if (!record) {
    throw new NotFoundError('晨午检记录不存在');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(record.childId, dataScope);
  validateClassAccess(record.classId, dataScope);
  return record;
}

/**
 * 创建晨午检记录
 */
export async function addCheckupRecord(req: Request, input: CreateCheckupInput): Promise<CheckupRecord> {
  const role = getCurrentUserRole(req);
  if (role !== Role.TEACHER && role !== Role.PRINCIPAL) {
    throw new ForbiddenError('只有教师或园长可以录入晨午检记录');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(input.childId, dataScope);
  const teacherId = getCurrentTeacherId(req) || getCurrentUserId(req);
  const teacherName = getCurrentUserName(req);
  return healthRepo.createCheckup(input, teacherId, teacherName);
}

/**
 * 修改晨午检记录
 */
export async function modifyCheckupRecord(
  req: Request,
  id: string,
  input: UpdateCheckupInput
): Promise<CheckupRecord> {
  const existing = await healthRepo.getCheckupById(id);
  if (!existing) {
    throw new NotFoundError('晨午检记录不存在');
  }
  const role = getCurrentUserRole(req);
  const teacherId = getCurrentTeacherId(req) || getCurrentUserId(req);
  if (role === Role.TEACHER && existing.checkedBy !== teacherId) {
    throw new ForbiddenError('只能修改自己录入的晨午检记录');
  }
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权修改晨午检记录');
  }
  const updated = await healthRepo.updateCheckup(id, input);
  if (!updated) {
    throw new InternalServerError('更新晨午检记录失败');
  }
  return updated;
}

/**
 * 删除晨午检记录
 */
export async function removeCheckupRecord(req: Request, id: string): Promise<void> {
  const existing = await healthRepo.getCheckupById(id);
  if (!existing) {
    throw new NotFoundError('晨午检记录不存在');
  }
  const role = getCurrentUserRole(req);
  const teacherId = getCurrentTeacherId(req) || getCurrentUserId(req);
  if (role === Role.TEACHER && existing.checkedBy !== teacherId) {
    throw new ForbiddenError('只能删除自己录入的晨午检记录');
  }
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权删除晨午检记录');
  }
  const success = await healthRepo.deleteCheckup(id);
  if (!success) {
    throw new InternalServerError('删除晨午检记录失败');
  }
}

/**
 * ========== 喂药记录 Service 函数 ==========
 */

/**
 * 查询喂药记录列表
 */
export async function queryMedicationList(
  req: Request,
  query: MedicationQueryInput
): Promise<PaginatedData<MedicationRecord>> {
  const dataScope = getDataScope(req);
  return healthRepo.getMedicationList(query, dataScope);
}

/**
 * 获取喂药记录详情
 */
export async function getMedicationDetail(req: Request, id: string): Promise<MedicationRecord> {
  const record = await healthRepo.getMedicationById(id);
  if (!record) {
    throw new NotFoundError('喂药记录不存在');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(record.childId, dataScope);
  validateClassAccess(record.classId, dataScope);
  return record;
}

/**
 * 创建喂药记录
 */
export async function addMedicationRecord(
  req: Request,
  input: CreateMedicationInput
): Promise<MedicationRecord> {
  const role = getCurrentUserRole(req);
  if (role !== Role.TEACHER && role !== Role.PRINCIPAL) {
    throw new ForbiddenError('只有教师或园长可以创建喂药记录');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(input.childId, dataScope);
  if (input.startDate > input.endDate) {
    throw new BadRequestError('开始日期不能晚于结束日期');
  }
  if (!input.guardianConsent) {
    throw new BadRequestError('需要家长签署用药授权同意书');
  }
  const teacherId = getCurrentTeacherId(req) || getCurrentUserId(req);
  const teacherName = getCurrentUserName(req);
  return healthRepo.createMedication(input, teacherId, teacherName);
}

/**
 * 修改喂药记录
 */
export async function modifyMedicationRecord(
  req: Request,
  id: string,
  input: UpdateMedicationInput
): Promise<MedicationRecord> {
  const existing = await healthRepo.getMedicationById(id);
  if (!existing) {
    throw new NotFoundError('喂药记录不存在');
  }
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权修改喂药记录');
  }
  const updated = await healthRepo.updateMedication(id, input);
  if (!updated) {
    throw new InternalServerError('更新喂药记录失败');
  }
  return updated;
}

/**
 * 删除喂药记录
 */
export async function removeMedicationRecord(req: Request, id: string): Promise<void> {
  const existing = await healthRepo.getMedicationById(id);
  if (!existing) {
    throw new NotFoundError('喂药记录不存在');
  }
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权删除喂药记录');
  }
  const success = await healthRepo.deleteMedication(id);
  if (!success) {
    throw new InternalServerError('删除喂药记录失败');
  }
}

/**
 * 执行喂药操作
 */
export async function markMedicationAdministered(
  req: Request,
  medicationId: string,
  logId: string,
  input: AdministerMedicationInput
): Promise<MedicationRecord> {
  const role = getCurrentUserRole(req);
  if (role !== Role.TEACHER && role !== Role.PRINCIPAL) {
    throw new ForbiddenError('只有教师或园长可以执行喂药操作');
  }
  const medication = await healthRepo.getMedicationById(medicationId);
  if (!medication) {
    throw new NotFoundError('喂药记录不存在');
  }
  if (medication.status !== 'ACTIVE') {
    throw new ConflictError('该喂药记录已结束或已停用');
  }
  const log = medication.administrationLogs.find((l) => l.id === logId);
  if (!log) {
    throw new NotFoundError('喂药执行记录不存在');
  }
  if (log.status === 'ADMINISTERED') {
    throw new ConflictError('该次喂药已执行，不可重复操作');
  }
  const updated = await healthRepo.administerMedication(medicationId, logId, input);
  if (!updated) {
    throw new InternalServerError('记录喂药操作失败');
  }
  return updated;
}

/**
 * ========== 异常事件 Service 函数 ==========
 */

/**
 * 查询异常事件列表
 */
export async function queryIncidentList(
  req: Request,
  query: IncidentQueryInput
): Promise<PaginatedData<IncidentRecord>> {
  const dataScope = getDataScope(req);
  return healthRepo.getIncidentList(query, dataScope);
}

/**
 * 获取异常事件详情
 */
export async function getIncidentDetail(req: Request, id: string): Promise<IncidentRecord> {
  const record = await healthRepo.getIncidentById(id);
  if (!record) {
    throw new NotFoundError('异常事件记录不存在');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(record.childId, dataScope);
  validateClassAccess(record.classId, dataScope);
  return record;
}

/**
 * 创建异常事件
 */
export async function addIncidentRecord(
  req: Request,
  input: CreateIncidentInput
): Promise<IncidentRecord> {
  const role = getCurrentUserRole(req);
  if (role !== Role.TEACHER && role !== Role.PRINCIPAL) {
    throw new ForbiddenError('只有教师或园长可以上报异常事件');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(input.childId, dataScope);
  const reporterId = getCurrentTeacherId(req) || getCurrentUserId(req);
  const reporterName = getCurrentUserName(req);
  return healthRepo.createIncident(input, reporterId, reporterName);
}

/**
 * 修改异常事件
 */
export async function modifyIncidentRecord(
  req: Request,
  id: string,
  input: UpdateIncidentInput
): Promise<IncidentRecord> {
  const existing = await healthRepo.getIncidentById(id);
  if (!existing) {
    throw new NotFoundError('异常事件记录不存在');
  }
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权修改异常事件记录');
  }
  const updated = await healthRepo.updateIncident(id, input);
  if (!updated) {
    throw new InternalServerError('更新异常事件记录失败');
  }
  return updated;
}

/**
 * 删除异常事件
 */
export async function removeIncidentRecord(req: Request, id: string): Promise<void> {
  const existing = await healthRepo.getIncidentById(id);
  if (!existing) {
    throw new NotFoundError('异常事件记录不存在');
  }
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权删除异常事件记录');
  }
  const success = await healthRepo.deleteIncident(id);
  if (!success) {
    throw new InternalServerError('删除异常事件记录失败');
  }
}

/**
 * ========== 健康提醒 Service 函数 ==========
 */

/**
 * 查询健康提醒列表
 */
export async function queryReminderList(
  req: Request,
  params: { childId?: string; status?: ReminderStatus; type?: ReminderType; startDate?: string; endDate?: string }
): Promise<HealthReminder[]> {
  const dataScope = getDataScope(req);
  return healthRepo.getReminderList(params, dataScope);
}

/**
 * 获取健康提醒详情
 */
export async function getReminderDetail(req: Request, id: string): Promise<HealthReminder> {
  const record = await healthRepo.getReminderById(id);
  if (!record) {
    throw new NotFoundError('健康提醒不存在');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(record.childId, dataScope);
  validateClassAccess(record.classId, dataScope);
  return record;
}

/**
 * 创建健康提醒
 */
export async function addReminder(req: Request, input: CreateReminderInput): Promise<HealthReminder> {
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权创建健康提醒');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(input.childId, dataScope);
  const creatorId = getCurrentUserId(req);
  return healthRepo.createReminder(input, creatorId);
}

/**
 * 修改健康提醒
 */
export async function modifyReminder(
  req: Request,
  id: string,
  input: UpdateReminderInput
): Promise<HealthReminder> {
  const existing = await healthRepo.getReminderById(id);
  if (!existing) {
    throw new NotFoundError('健康提醒不存在');
  }
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权修改健康提醒');
  }
  const updated = await healthRepo.updateReminder(id, input);
  if (!updated) {
    throw new InternalServerError('更新健康提醒失败');
  }
  return updated;
}

/**
 * 标记提醒完成
 */
export async function markReminderCompleted(req: Request, id: string): Promise<HealthReminder> {
  const existing = await healthRepo.getReminderById(id);
  if (!existing) {
    throw new NotFoundError('健康提醒不存在');
  }
  if (existing.status === ReminderStatus.COMPLETED) {
    throw new ConflictError('该提醒已完成，不可重复操作');
  }
  if (existing.status === ReminderStatus.CANCELLED) {
    throw new ConflictError('该提醒已取消');
  }
  const userId = getCurrentUserId(req);
  const updated = await healthRepo.completeReminder(id, userId);
  if (!updated) {
    throw new InternalServerError('标记提醒完成失败');
  }
  return updated;
}

/**
 * 删除健康提醒
 */
export async function removeReminder(req: Request, id: string): Promise<void> {
  const existing = await healthRepo.getReminderById(id);
  if (!existing) {
    throw new NotFoundError('健康提醒不存在');
  }
  const role = getCurrentUserRole(req);
  if (role === Role.PARENT) {
    throw new ForbiddenError('家长无权删除健康提醒');
  }
  const success = await healthRepo.deleteReminder(id);
  if (!success) {
    throw new InternalServerError('删除健康提醒失败');
  }
}

/**
 * ========== 生长记录 Service 函数 ==========
 */

/**
 * 查询生长记录列表
 */
export async function queryGrowthRecords(
  req: Request,
  childId: string,
  startDate?: string,
  endDate?: string
): Promise<GrowthRecord[]> {
  const dataScope = getDataScope(req);
  validateChildAccess(childId, dataScope);
  return healthRepo.getGrowthRecords(childId, startDate, endDate);
}

/**
 * 创建生长记录
 */
export async function addGrowthRecord(
  req: Request,
  input: CreateGrowthRecordInput
): Promise<GrowthRecord> {
  const role = getCurrentUserRole(req);
  if (role !== Role.TEACHER && role !== Role.PRINCIPAL) {
    throw new ForbiddenError('只有教师或园长可以录入生长记录');
  }
  const dataScope = getDataScope(req);
  validateChildAccess(input.childId, dataScope);
  const recorderId = getCurrentUserId(req);
  return healthRepo.createGrowthRecord(input, recorderId);
}

/**
 * 获取生长曲线数据
 */
export async function getGrowthChart(
  req: Request,
  childId: string,
  childName: string,
  gender: 'MALE' | 'FEMALE',
  birthDate: string
): Promise<GrowthChartData> {
  const dataScope = getDataScope(req);
  validateChildAccess(childId, dataScope);
  return healthRepo.getGrowthChartData(childId, childName, gender, birthDate);
}

/**
 * ========== 健康概览与统计 Service 函数 ==========
 */

/**
 * 获取孩子健康概览
 */
export async function getChildHealthOverviewService(
  req: Request,
  childId: string
): Promise<ChildHealthOverview> {
  const dataScope = getDataScope(req);
  validateChildAccess(childId, dataScope);
  return healthRepo.getChildHealthOverview(childId);
}

/**
 * 获取健康统计数据
 */
export async function getHealthStatisticsService(
  req: Request,
  startDate: string,
  endDate: string
): Promise<HealthStatistics> {
  if (startDate > endDate) {
    throw new BadRequestError('开始日期不能晚于结束日期');
  }
  const dataScope = getDataScope(req);
  return healthRepo.getHealthStatistics(startDate, endDate, dataScope);
}

/**
 * 内部服务器错误类（简化使用）
 */
class InternalServerError extends Error {
  statusCode = 500;
  code = 'INTERNAL_SERVER_ERROR';
  constructor(message: string) {
    super(message);
    this.name = 'InternalServerError';
  }
}
