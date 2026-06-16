/**
 * 档案模块 业务逻辑层 (Service)
 * 处理园所、班级、婴幼儿、教师档案的业务逻辑
 */
import { NotFoundError, ConflictError, ForbiddenError } from '../../common/errors';
import { Role } from '../../common/types';
import {
  getKindergarten,
  updateKindergarten,
  getClassList,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
  getClassChildren,
  getChildList,
  getChildById,
  createChild,
  updateChild,
  addGuardian,
  removeGuardian,
  addAllergen,
  removeAllergen,
  addMedicationNote,
  removeMedicationNote,
  getTeacherList,
  getTeacherById,
  createTeacher,
  updateTeacher as repoUpdateTeacher,
} from './archive.repo';
import { generateId } from '../../common/utils/crypto';
import {
  Kindergarten,
  ClassInfo,
  ChildListItem,
  ChildDetail,
  TeacherProfile,
  UpdateKindergartenRequest,
  CreateClassRequest,
  UpdateClassRequest,
  ClassQueryParams,
  ChildQueryParams,
  CreateChildRequest,
  UpdateChildRequest,
  AddGuardianRequest,
  AddAllergenRequest,
  AddMedicationNoteRequest,
  CreateTeacherRequest,
  UpdateTeacherRequest,
  TeacherQueryParams,
  GuardianInfo,
} from './archive.dto';

/**
 * 园所Service
 */
export async function getKindergartenInfo(): Promise<Kindergarten> {
  console.log('[ArchiveService] getKindergartenInfo');
  return getKindergarten();
}

export async function updateKindergartenInfo(data: UpdateKindergartenRequest): Promise<Kindergarten> {
  console.log('[ArchiveService] updateKindergartenInfo');
  return updateKindergarten(data);
}

/**
 * 班级Service
 */
export async function getClasses(
  params: ClassQueryParams & { classIds?: string[] }
): Promise<{ list: ClassInfo[]; total: number; page: number; pageSize: number; totalPages: number }> {
  console.log('[ArchiveService] getClasses');
  const result = await getClassList({
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 20,
    keyword: params.keyword,
    grade: params.grade,
    classIds: params.classIds,
  });
  const totalPages = Math.ceil(result.total / (params.pageSize ?? 20));
  return {
    ...result,
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 20,
    totalPages,
  };
}

export async function getClassDetail(id: string): Promise<ClassInfo> {
  console.log('[ArchiveService] getClassDetail:', id);
  const cls = await getClassById(id);
  if (!cls) {
    throw new NotFoundError('班级不存在');
  }
  return cls;
}

export async function createNewClass(data: CreateClassRequest): Promise<ClassInfo> {
  console.log('[ArchiveService] createNewClass');
  return createClass(data);
}

export async function updateExistingClass(id: string, data: UpdateClassRequest): Promise<ClassInfo> {
  console.log('[ArchiveService] updateExistingClass:', id);
  const updated = await updateClass(id, data);
  if (!updated) {
    throw new NotFoundError('班级不存在');
  }
  return updated;
}

export async function deleteExistingClass(id: string): Promise<void> {
  console.log('[ArchiveService] deleteExistingClass:', id);
  const deleted = await deleteClass(id);
  if (!deleted) {
    throw new NotFoundError('班级不存在');
  }
}

export async function getClassChildrenList(classId: string): Promise<ChildListItem[]> {
  console.log('[ArchiveService] getClassChildrenList:', classId);
  const cls = await getClassById(classId);
  if (!cls) {
    throw new NotFoundError('班级不存在');
  }
  return getClassChildren(classId);
}

/**
 * 婴幼儿档案Service
 */
export async function getChildren(
  params: ChildQueryParams & { childIds?: string[] }
): Promise<{ list: ChildListItem[]; total: number; page: number; pageSize: number; totalPages: number }> {
  console.log('[ArchiveService] getChildren');
  const result = await getChildList({
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 30,
    keyword: params.keyword,
    classId: params.classId,
    gender: params.gender,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
    childIds: params.childIds,
  });
  const totalPages = Math.ceil(result.total / (params.pageSize ?? 30));
  return {
    ...result,
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 30,
    totalPages,
  };
}

export async function getChildDetail(id: string, userRole: Role, scopeChildIds?: string[]): Promise<ChildDetail> {
  console.log('[ArchiveService] getChildDetail:', id);
  const child = await getChildById(id);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  if (userRole === Role.PARENT && scopeChildIds && !scopeChildIds.includes(id)) {
    throw new ForbiddenError('无权访问该婴幼儿档案');
  }
  return child;
}

export async function createNewChild(data: CreateChildRequest): Promise<ChildDetail> {
  console.log('[ArchiveService] createNewChild');
  return createChild(data);
}

export async function updateExistingChild(id: string, data: UpdateChildRequest): Promise<ChildDetail> {
  console.log('[ArchiveService] updateExistingChild:', id);
  const updated = await updateChild(id, data);
  if (!updated) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  return updated;
}

export async function addChildGuardian(
  childId: string,
  data: AddGuardianRequest
): Promise<GuardianInfo> {
  console.log('[ArchiveService] addChildGuardian:', childId);
  const child = await getChildById(childId);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  const guardian = await addGuardian(childId, data.parentId, data.relation, data.isPrimary ?? false);
  if (!guardian) {
    throw new ConflictError('该家长已是此孩子的监护人');
  }
  return guardian;
}

export async function removeChildGuardian(childId: string, guardianId: string): Promise<void> {
  console.log('[ArchiveService] removeChildGuardian:', { childId, guardianId });
  const child = await getChildById(childId);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  const removed = await removeGuardian(childId, guardianId);
  if (!removed) {
    throw new NotFoundError('监护人关系不存在');
  }
}

export async function addChildAllergen(
  childId: string,
  data: AddAllergenRequest
) {
  console.log('[ArchiveService] addChildAllergen:', childId);
  const child = await getChildById(childId);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  return addAllergen(childId, data);
}

export async function removeChildAllergen(childId: string, allergenId: string): Promise<void> {
  console.log('[ArchiveService] removeChildAllergen:', { childId, allergenId });
  const child = await getChildById(childId);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  const removed = await removeAllergen(childId, allergenId);
  if (!removed) {
    throw new NotFoundError('过敏原记录不存在');
  }
}

export async function addChildMedicationNote(
  childId: string,
  data: AddMedicationNoteRequest
) {
  console.log('[ArchiveService] addChildMedicationNote:', childId);
  const child = await getChildById(childId);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  return addMedicationNote(childId, data);
}

export async function removeChildMedicationNote(childId: string, noteId: string): Promise<void> {
  console.log('[ArchiveService] removeChildMedicationNote:', { childId, noteId });
  const child = await getChildById(childId);
  if (!child) {
    throw new NotFoundError('婴幼儿档案不存在');
  }
  const removed = await removeMedicationNote(childId, noteId);
  if (!removed) {
    throw new NotFoundError('用药须知记录不存在');
  }
}

/**
 * 教师档案Service
 */
export async function getTeachers(
  params: TeacherQueryParams
): Promise<{ list: TeacherProfile[]; total: number; page: number; pageSize: number; totalPages: number }> {
  console.log('[ArchiveService] getTeachers');
  const result = await getTeacherList({
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 20,
    keyword: params.keyword,
    subject: params.subject,
    classId: params.classId,
  });
  const totalPages = Math.ceil(result.total / (params.pageSize ?? 20));
  return {
    ...result,
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 20,
    totalPages,
  };
}

export async function getTeacherDetail(id: string): Promise<TeacherProfile> {
  console.log('[ArchiveService] getTeacherDetail:', id);
  const teacher = await getTeacherById(id);
  if (!teacher) {
    throw new NotFoundError('教师档案不存在');
  }
  return teacher;
}

export async function createNewTeacher(data: CreateTeacherRequest): Promise<TeacherProfile> {
  console.log('[ArchiveService] createNewTeacher');
  const { classAssignments, password, ...rest } = data;
  const newTeacher = await createTeacher({
    ...rest,
    userId: generateId(),
  });
  if (classAssignments && classAssignments.length > 0) {
    return repoUpdateTeacher(newTeacher.id, { classAssignments }) || newTeacher;
  }
  return newTeacher;
}

export async function updateExistingTeacher(id: string, data: UpdateTeacherRequest): Promise<TeacherProfile> {
  console.log('[ArchiveService] updateExistingTeacher:', id);
  const updated = await repoUpdateTeacher(id, data);
  if (!updated) {
    throw new NotFoundError('教师档案不存在');
  }
  return updated;
}
