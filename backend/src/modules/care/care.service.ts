/**
 * 照护记录模块 业务逻辑层 (Service)
 */
import { NotFoundError, BadRequestError, ForbiddenError } from '../../common/errors';
import { Role } from '../../common/types';
import {
  queryCareRecords,
  getCareRecordById,
  createCareRecord,
  batchCreateCareRecords,
  updateCareRecord,
  deleteCareRecord,
  getDailyClassSummary,
  getChildDailyTimeline,
  getAllCareSchemas,
  getCareSchemaById,
  createCareSchema,
  updateCareSchemaById,
} from './care.repo';
import {
  CareRecordQueryParams,
  CreateCareRecordRequest,
  UpdateCareRecordRequest,
  BatchCareRecordRequest,
  CreateCareSchemaRequest,
  UpdateCareSchemaRequest,
} from './care.dto';
import { validatePayloadByType } from './care.schema';

export async function getRecords(
  params: CareRecordQueryParams & { childIds?: string[]; classIds?: string[] }
) {
  console.log('[CareService] getRecords');
  const { page = 1, pageSize = 50 } = params;
  const result = await queryCareRecords(params);
  const totalPages = Math.ceil(result.total / pageSize);
  return { ...result, page, pageSize, totalPages };
}

export async function getRecord(
  id: string,
  userRole: Role,
  scopeChildIds?: string[],
  scopeClassIds?: string[]
) {
  console.log('[CareService] getRecord:', id);
  const record = await getCareRecordById(id);
  if (!record) throw new NotFoundError('照护记录不存在');
  if (userRole === Role.PARENT && scopeChildIds && !scopeChildIds.includes(record.childId)) {
    throw new ForbiddenError('无权访问此记录');
  }
  if (userRole === Role.TEACHER && scopeClassIds && !scopeClassIds.includes(record.classId)) {
    throw new ForbiddenError('无权访问此记录');
  }
  return record;
}

export async function addRecord(data: CreateCareRecordRequest, teacherId: string) {
  console.log('[CareService] addRecord');
  const validation = validatePayloadByType(data.recordType, data.payload);
  if (!validation.success) {
    throw new BadRequestError(`Payload校验失败: ${validation.error}`);
  }
  return createCareRecord({ ...data, teacherId });
}

export async function addBatchRecords(data: BatchCareRecordRequest, teacherId: string) {
  console.log('[CareService] addBatchRecords');
  const validation = validatePayloadByType(data.recordType, data.payload);
  if (!validation.success) {
    throw new BadRequestError(`Payload校验失败: ${validation.error}`);
  }
  return batchCreateCareRecords({ ...data, teacherId });
}

export async function modifyRecord(
  id: string,
  data: UpdateCareRecordRequest,
  teacherId: string,
  userRole: Role
) {
  console.log('[CareService] modifyRecord:', id);
  const existing = await getCareRecordById(id);
  if (!existing) throw new NotFoundError('照护记录不存在');
  if (userRole === Role.TEACHER && existing.teacherId !== teacherId) {
    throw new ForbiddenError('只能修改自己创建的记录');
  }
  const updated = await updateCareRecord(id, data);
  if (!updated) throw new NotFoundError('照护记录不存在');
  return updated;
}

export async function removeRecord(id: string, teacherId: string, userRole: Role) {
  console.log('[CareService] removeRecord:', id);
  const existing = await getCareRecordById(id);
  if (!existing) throw new NotFoundError('照护记录不存在');
  if (userRole === Role.TEACHER && existing.teacherId !== teacherId) {
    throw new ForbiddenError('只能删除自己创建的记录');
  }
  const deleted = await deleteCareRecord(id);
  if (!deleted) throw new NotFoundError('照护记录不存在');
}

export async function getClassSummary(classId: string, date: string, userRole: Role, scopeClassIds?: string[]) {
  console.log('[CareService] getClassSummary:', classId, date);
  if (userRole === Role.TEACHER && scopeClassIds && !scopeClassIds.includes(classId)) {
    throw new ForbiddenError('无权访问该班级数据');
  }
  return getDailyClassSummary(classId, date);
}

export async function getChildTimeline(childId: string, date: string, userRole: Role, scopeChildIds?: string[]) {
  console.log('[CareService] getChildTimeline:', childId, date);
  if (userRole === Role.PARENT && scopeChildIds && !scopeChildIds.includes(childId)) {
    throw new ForbiddenError('无权访问该孩子数据');
  }
  return getChildDailyTimeline(childId, date);
}

export async function listSchemas(enabledOnly?: boolean) {
  console.log('[CareService] listSchemas');
  return getAllCareSchemas(enabledOnly);
}

export async function addSchema(data: CreateCareSchemaRequest) {
  console.log('[CareService] addSchema');
  return createCareSchema(data);
}

export async function modifySchema(id: string, data: UpdateCareSchemaRequest) {
  console.log('[CareService] modifySchema:', id);
  const updated = await updateCareSchemaById(id, data);
  if (!updated) throw new NotFoundError('Schema不存在');
  return updated;
}
