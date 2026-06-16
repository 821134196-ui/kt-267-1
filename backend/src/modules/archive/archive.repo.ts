/**
 * 档案模块 数据访问层 (Repository)
 * 使用Mock数据模拟数据库查询，便于前端对接
 */
import { generateId, generateInviteCode } from '../../common/utils/crypto';
import { formatAge } from '../../common/utils/date';
import {
  Kindergarten,
  ClassInfo,
  ChildListItem,
  ChildDetail,
  Allergen,
  MedicationNote,
  EmergencyContact,
  GuardianInfo,
  TeacherProfile,
} from './archive.dto';

/**
 * 模拟园所数据
 */
let MOCK_KINDERGARTEN: Kindergarten = {
  id: 'kg-001',
  name: '阳光宝贝国际幼儿园',
  address: '北京市朝阳区建国路88号阳光花园',
  contact: '王园长',
  phone: '13800000001',
  logo: 'https://api.dicebear.com/7.x/icons/svg?seed=kindergarten&backgroundColor=b6e3f4',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: new Date().toISOString(),
};

/**
 * 模拟班级数据
 */
let MOCK_CLASSES: ClassInfo[] = [
  {
    id: 'class-001',
    name: '小一班',
    grade: '小班',
    capacity: 25,
    kindergartenId: 'kg-001',
    teacherCount: 2,
    childCount: 18,
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'class-002',
    name: '小二班',
    grade: '小班',
    capacity: 25,
    kindergartenId: 'kg-001',
    teacherCount: 2,
    childCount: 20,
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'class-003',
    name: '中一班',
    grade: '中班',
    capacity: 30,
    kindergartenId: 'kg-001',
    teacherCount: 2,
    childCount: 22,
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
];

/**
 * 班级ID到名称映射
 */
const CLASS_NAME_MAP: Record<string, string> = {
  'class-001': '小一班',
  'class-002': '小二班',
  'class-003': '中一班',
};

/**
 * 模拟婴幼儿数据
 */
let MOCK_CHILDREN: Array<{
  id: string;
  name: string;
  birth?: string;
  gender?: string;
  avatar?: string;
  inviteCode: string;
  classId?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}> = [
  {
    id: 'child-001',
    name: '张小宝',
    birth: '2022-03-15T00:00:00.000Z',
    gender: '男',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaobao',
    inviteCode: '123456',
    classId: 'class-001',
    createdAt: '2024-02-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'child-002',
    name: '李小美',
    birth: '2022-05-20T00:00:00.000Z',
    gender: '女',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaomei',
    inviteCode: '234567',
    classId: 'class-001',
    createdAt: '2024-02-05T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'child-003',
    name: '王小豆',
    birth: '2022-07-10T00:00:00.000Z',
    gender: '男',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaodou',
    inviteCode: '345678',
    classId: 'class-002',
    createdAt: '2024-02-10T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'child-004',
    name: '赵小乐',
    birth: '2021-11-25T00:00:00.000Z',
    gender: '男',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaole',
    inviteCode: '456789',
    classId: 'class-002',
    createdAt: '2024-01-28T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'child-005',
    name: '孙小芳',
    birth: '2021-09-12T00:00:00.000Z',
    gender: '女',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaofang',
    inviteCode: '567890',
    classId: 'class-003',
    createdAt: '2024-01-20T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'child-006',
    name: '周小杰',
    birth: '2021-12-30T00:00:00.000Z',
    gender: '男',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaojie',
    inviteCode: '678901',
    classId: 'class-003',
    createdAt: '2024-02-12T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
];

/**
 * 模拟过敏原数据
 */
let MOCK_ALLERGENS: Allergen[] = [
  { id: 'aller-001', childId: 'child-001', name: '花生', severity: 'severe', note: '严重过敏，接触即可引发皮疹', createdAt: '2024-02-01T00:00:00.000Z' },
  { id: 'aller-002', childId: 'child-001', name: '牛奶', severity: 'moderate', note: '乳糖不耐受', createdAt: '2024-02-01T00:00:00.000Z' },
  { id: 'aller-003', childId: 'child-003', name: '鸡蛋', severity: 'mild', note: '食用少量无影响', createdAt: '2024-02-10T00:00:00.000Z' },
  { id: 'aller-004', childId: 'child-005', name: '海鲜', severity: 'severe', note: '严禁食用', createdAt: '2024-01-20T00:00:00.000Z' },
];

/**
 * 模拟用药须知数据
 */
let MOCK_MEDICATION_NOTES: MedicationNote[] = [
  { id: 'med-001', childId: 'child-001', drugName: '维生素D滴剂', dose: '400IU/次', frequency: '每日1次，早餐后', note: '与奶同服', createdAt: '2024-02-01T00:00:00.000Z', updatedAt: new Date().toISOString() },
  { id: 'med-002', childId: 'child-004', drugName: '益生菌', dose: '1袋/次', frequency: '每日2次，早晚各1袋', note: '温水冲服', createdAt: '2024-01-28T00:00:00.000Z', updatedAt: new Date().toISOString() },
];

/**
 * 模拟紧急联系人数据
 */
let MOCK_EMERGENCY_CONTACTS: EmergencyContact[] = [
  { id: 'ec-001', childId: 'child-001', name: '张爸爸', phone: '13900000001', relation: '父亲', createdAt: '2024-02-01T00:00:00.000Z' },
  { id: 'ec-002', childId: 'child-001', name: '李阿姨', phone: '13900000002', relation: '母亲', createdAt: '2024-02-01T00:00:00.000Z' },
  { id: 'ec-003', childId: 'child-002', name: '李先生', phone: '13900000010', relation: '父亲', createdAt: '2024-02-05T00:00:00.000Z' },
  { id: 'ec-004', childId: 'child-003', name: '王先生', phone: '13900000020', relation: '父亲', createdAt: '2024-02-10T00:00:00.000Z' },
];

/**
 * 模拟监护人数据
 */
let MOCK_GUARDIANS: Array<{
  id: string;
  parentId: string;
  childId: string;
  relation: string;
  isPrimary: boolean;
  createdAt: string;
}> = [
  { id: 'guard-001', parentId: 'parent-001', childId: 'child-001', relation: '父亲', isPrimary: true, createdAt: '2024-02-01T00:00:00.000Z' },
  { id: 'guard-002', parentId: 'parent-001', childId: 'child-002', relation: '舅舅', isPrimary: false, createdAt: '2024-02-01T00:00:00.000Z' },
  { id: 'guard-003', parentId: 'parent-002', childId: 'child-003', relation: '父亲', isPrimary: true, createdAt: '2024-02-10T00:00:00.000Z' },
];

/**
 * 家长基本信息映射
 */
const PARENT_INFO_MAP: Record<string, { parentName: string; phone: string; avatar: string }> = {
  'parent-001': { parentName: '张爸爸', phone: '13900000001', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangba' },
  'parent-002': { parentName: '王先生', phone: '13900000020', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangsi' },
  'parent-003': { parentName: '赵妈妈', phone: '13900000030', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoma' },
  'parent-004': { parentName: '孙爸爸', phone: '13900000040', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba' },
};

/**
 * 模拟教师数据
 */
let MOCK_TEACHERS: Array<{
  id: string;
  userId: string;
  username: string;
  employeeNo?: string;
  subject?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}> = [
  {
    id: 'teacher-001',
    userId: 'user-teacher-001',
    username: 'teacher001',
    employeeNo: 'T2024001',
    subject: '主班教师',
    phone: '13800000002',
    email: 'teacher001@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher001',
    createdAt: '2024-01-05T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'teacher-002',
    userId: 'user-teacher-002',
    username: 'teacher002',
    employeeNo: 'T2024002',
    subject: '副班教师',
    phone: '13800000003',
    email: 'teacher002@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher002',
    createdAt: '2024-01-08T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'teacher-003',
    userId: 'user-teacher-003',
    username: 'teacher003',
    employeeNo: 'T2024003',
    subject: '生活老师',
    phone: '13800000004',
    email: 'teacher003@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher003',
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'teacher-004',
    userId: 'user-teacher-004',
    username: 'teacher004',
    employeeNo: 'T2024004',
    subject: '保健医',
    phone: '13800000005',
    email: 'teacher004@kindergarten.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher004',
    createdAt: '2024-01-12T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
];

/**
 * 模拟教师班级分配
 */
let MOCK_TEACHER_CLASSES: Array<{
  id: string;
  teacherId: string;
  classId: string;
  isHead: boolean;
  createdAt: string;
}> = [
  { id: 'tc-001', teacherId: 'teacher-001', classId: 'class-001', isHead: true, createdAt: '2024-01-15T00:00:00.000Z' },
  { id: 'tc-002', teacherId: 'teacher-001', classId: 'class-002', isHead: false, createdAt: '2024-01-15T00:00:00.000Z' },
  { id: 'tc-003', teacherId: 'teacher-002', classId: 'class-001', isHead: false, createdAt: '2024-01-15T00:00:00.000Z' },
  { id: 'tc-004', teacherId: 'teacher-003', classId: 'class-003', isHead: true, createdAt: '2024-01-10T00:00:00.000Z' },
  { id: 'tc-005', teacherId: 'teacher-004', classId: 'class-002', isHead: false, createdAt: '2024-01-12T00:00:00.000Z' },
  { id: 'tc-006', teacherId: 'teacher-004', classId: 'class-003', isHead: false, createdAt: '2024-01-12T00:00:00.000Z' },
];

/**
 * 园所Repo方法
 */
export async function getKindergarten(): Promise<Kindergarten> {
  console.log('[ArchiveRepo] getKindergarten');
  return { ...MOCK_KINDERGARTEN };
}

export async function updateKindergarten(data: Partial<Kindergarten>): Promise<Kindergarten> {
  console.log('[ArchiveRepo] updateKindergarten');
  MOCK_KINDERGARTEN = { ...MOCK_KINDERGARTEN, ...data, updatedAt: new Date().toISOString() };
  return { ...MOCK_KINDERGARTEN };
}

/**
 * 班级Repo方法
 */
export async function getClassList(params: {
  page: number;
  pageSize: number;
  keyword?: string;
  grade?: string;
  classIds?: string[];
}): Promise<{ list: ClassInfo[]; total: number }> {
  console.log('[ArchiveRepo] getClassList', params);
  let filtered = [...MOCK_CLASSES];

  if (params.classIds) {
    filtered = filtered.filter((c) => params.classIds!.includes(c.id));
  }
  if (params.keyword) {
    filtered = filtered.filter((c) => c.name.includes(params.keyword!));
  }
  if (params.grade) {
    filtered = filtered.filter((c) => c.grade === params.grade);
  }

  const total = filtered.length;
  const start = (params.page - 1) * params.pageSize;
  const list = filtered.slice(start, start + params.pageSize);

  return { list, total };
}

export async function getClassById(id: string): Promise<ClassInfo | null> {
  console.log('[ArchiveRepo] getClassById:', id);
  return MOCK_CLASSES.find((c) => c.id === id) || null;
}

export async function createClass(data: Omit<ClassInfo, 'id' | 'kindergartenId' | 'teacherCount' | 'childCount' | 'createdAt' | 'updatedAt'>): Promise<ClassInfo> {
  console.log('[ArchiveRepo] createClass');
  const newClass: ClassInfo = {
    id: generateId(),
    ...data,
    kindergartenId: 'kg-001',
    teacherCount: 0,
    childCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_CLASSES.push(newClass);
  return newClass;
}

export async function updateClass(id: string, data: Partial<ClassInfo>): Promise<ClassInfo | null> {
  console.log('[ArchiveRepo] updateClass:', id);
  const index = MOCK_CLASSES.findIndex((c) => c.id === id);
  if (index === -1) return null;
  MOCK_CLASSES[index] = { ...MOCK_CLASSES[index], ...data, updatedAt: new Date().toISOString() };
  return MOCK_CLASSES[index];
}

export async function deleteClass(id: string): Promise<boolean> {
  console.log('[ArchiveRepo] deleteClass:', id);
  const index = MOCK_CLASSES.findIndex((c) => c.id === id);
  if (index === -1) return false;
  MOCK_CLASSES.splice(index, 1);
  return true;
}

export async function getClassChildren(classId: string): Promise<ChildListItem[]> {
  console.log('[ArchiveRepo] getClassChildren:', classId);
  return MOCK_CHILDREN
    .filter((c) => c.classId === classId && !c.deletedAt)
    .map(toChildListItem);
}

/**
 * 婴幼儿Repo方法
 */
function toChildListItem(child: typeof MOCK_CHILDREN[0]): ChildListItem {
  const guardians = MOCK_GUARDIANS.filter((g) => g.childId === child.id);
  return {
    id: child.id,
    name: child.name,
    birth: child.birth,
    gender: child.gender,
    avatar: child.avatar,
    classId: child.classId,
    className: child.classId ? CLASS_NAME_MAP[child.classId] : undefined,
    age: child.birth ? formatAge(child.birth) : undefined,
    inviteCode: child.inviteCode,
    guardianCount: guardians.length,
    createdAt: child.createdAt,
  };
}

export async function getChildList(params: {
  page: number;
  pageSize: number;
  keyword?: string;
  classId?: string;
  gender?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  childIds?: string[];
}): Promise<{ list: ChildListItem[]; total: number }> {
  console.log('[ArchiveRepo] getChildList', params);
  let filtered = MOCK_CHILDREN.filter((c) => !c.deletedAt);

  if (params.childIds) {
    filtered = filtered.filter((c) => params.childIds!.includes(c.id));
  }
  if (params.classId) {
    filtered = filtered.filter((c) => c.classId === params.classId);
  }
  if (params.keyword) {
    filtered = filtered.filter((c) => c.name.includes(params.keyword!) || c.inviteCode.includes(params.keyword!));
  }
  if (params.gender) {
    filtered = filtered.filter((c) => c.gender === params.gender);
  }

  const sortKey = (params.sortBy || 'createdAt') as keyof typeof filtered[0];
  filtered.sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (!av || !bv) return 0;
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return params.sortOrder === 'asc' ? cmp : -cmp;
  });

  const total = filtered.length;
  const start = (params.page - 1) * params.pageSize;
  const list = filtered.slice(start, start + params.pageSize).map(toChildListItem);

  return { list, total };
}

export async function getChildById(id: string): Promise<ChildDetail | null> {
  console.log('[ArchiveRepo] getChildById:', id);
  const child = MOCK_CHILDREN.find((c) => c.id === id && !c.deletedAt);
  if (!child) return null;

  const guardians: GuardianInfo[] = MOCK_GUARDIANS
    .filter((g) => g.childId === id)
    .map((g) => {
      const info = PARENT_INFO_MAP[g.parentId];
      return {
        ...g,
        parentName: info?.parentName,
        phone: info?.phone,
        avatar: info?.avatar,
      };
    });

  return {
    ...child,
    className: child.classId ? CLASS_NAME_MAP[child.classId] : undefined,
    age: child.birth ? formatAge(child.birth) : undefined,
    guardianChildren: guardians,
    allergens: MOCK_ALLERGENS.filter((a) => a.childId === id),
    medicationNotes: MOCK_MEDICATION_NOTES.filter((m) => m.childId === id),
    emergencyContacts: MOCK_EMERGENCY_CONTACTS.filter((e) => e.childId === id),
  };
}

export async function createChild(data: Omit<typeof MOCK_CHILDREN[0], 'id' | 'inviteCode' | 'createdAt' | 'updatedAt' | 'deletedAt'>): Promise<ChildDetail> {
  console.log('[ArchiveRepo] createChild');
  const newChild = {
    id: generateId(),
    ...data,
    inviteCode: generateInviteCode(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_CHILDREN.push(newChild);
  return getChildById(newChild.id)!;
}

export async function updateChild(id: string, data: Partial<typeof MOCK_CHILDREN[0]>): Promise<ChildDetail | null> {
  console.log('[ArchiveRepo] updateChild:', id);
  const index = MOCK_CHILDREN.findIndex((c) => c.id === id && !c.deletedAt);
  if (index === -1) return null;
  MOCK_CHILDREN[index] = { ...MOCK_CHILDREN[index], ...data, updatedAt: new Date().toISOString() };
  return getChildById(id);
}

export async function addGuardian(childId: string, parentId: string, relation: string, isPrimary: boolean): Promise<GuardianInfo | null> {
  console.log('[ArchiveRepo] addGuardian:', { childId, parentId });
  const existing = MOCK_GUARDIANS.find((g) => g.childId === childId && g.parentId === parentId);
  if (existing) return null;

  const guardian = {
    id: generateId(),
    parentId,
    childId,
    relation,
    isPrimary,
    createdAt: new Date().toISOString(),
  };
  MOCK_GUARDIANS.push(guardian);

  const info = PARENT_INFO_MAP[parentId];
  return {
    ...guardian,
    parentName: info?.parentName,
    phone: info?.phone,
    avatar: info?.avatar,
  };
}

export async function removeGuardian(childId: string, guardianId: string): Promise<boolean> {
  console.log('[ArchiveRepo] removeGuardian:', { childId, guardianId });
  const index = MOCK_GUARDIANS.findIndex((g) => g.id === guardianId && g.childId === childId);
  if (index === -1) return false;
  MOCK_GUARDIANS.splice(index, 1);
  return true;
}

export async function addAllergen(childId: string, data: { name: string; severity: Allergen['severity']; note?: string }): Promise<Allergen> {
  console.log('[ArchiveRepo] addAllergen:', childId);
  const allergen: Allergen = {
    id: generateId(),
    childId,
    ...data,
    createdAt: new Date().toISOString(),
  };
  MOCK_ALLERGENS.push(allergen);
  return allergen;
}

export async function removeAllergen(childId: string, allergenId: string): Promise<boolean> {
  console.log('[ArchiveRepo] removeAllergen:', { childId, allergenId });
  const index = MOCK_ALLERGENS.findIndex((a) => a.id === allergenId && a.childId === childId);
  if (index === -1) return false;
  MOCK_ALLERGENS.splice(index, 1);
  return true;
}

export async function addMedicationNote(childId: string, data: { drugName: string; dose: string; frequency: string; note?: string }): Promise<MedicationNote> {
  console.log('[ArchiveRepo] addMedicationNote:', childId);
  const note: MedicationNote = {
    id: generateId(),
    childId,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_MEDICATION_NOTES.push(note);
  return note;
}

export async function removeMedicationNote(childId: string, noteId: string): Promise<boolean> {
  console.log('[ArchiveRepo] removeMedicationNote:', { childId, noteId });
  const index = MOCK_MEDICATION_NOTES.findIndex((m) => m.id === noteId && m.childId === childId);
  if (index === -1) return false;
  MOCK_MEDICATION_NOTES.splice(index, 1);
  return true;
}

/**
 * 教师Repo方法
 */
export async function getTeacherList(params: {
  page: number;
  pageSize: number;
  keyword?: string;
  subject?: string;
  classId?: string;
}): Promise<{ list: TeacherProfile[]; total: number }> {
  console.log('[ArchiveRepo] getTeacherList', params);
  let filtered = [...MOCK_TEACHERS];

  if (params.keyword) {
    filtered = filtered.filter((t) =>
      t.username.includes(params.keyword!) || (t.employeeNo?.includes(params.keyword!))
    );
  }
  if (params.subject) {
    filtered = filtered.filter((t) => t.subject === params.subject);
  }
  if (params.classId) {
    const teacherIdsInClass = MOCK_TEACHER_CLASSES
      .filter((tc) => tc.classId === params.classId)
      .map((tc) => tc.teacherId);
    filtered = filtered.filter((t) => teacherIdsInClass.includes(t.id));
  }

  const total = filtered.length;
  const start = (params.page - 1) * params.pageSize;
  const list = filtered.slice(start, start + params.pageSize).map(toTeacherProfile);

  return { list, total };
}

function toTeacherProfile(teacher: typeof MOCK_TEACHERS[0]): TeacherProfile {
  const assignments = MOCK_TEACHER_CLASSES
    .filter((tc) => tc.teacherId === teacher.id)
    .map((tc) => ({
      classId: tc.classId,
      className: CLASS_NAME_MAP[tc.classId] || '未知班级',
      isHead: tc.isHead,
    }));

  return {
    ...teacher,
    classAssignments: assignments,
  };
}

export async function getTeacherById(id: string): Promise<TeacherProfile | null> {
  console.log('[ArchiveRepo] getTeacherById:', id);
  const teacher = MOCK_TEACHERS.find((t) => t.id === id);
  return teacher ? toTeacherProfile(teacher) : null;
}

export async function createTeacher(data: Omit<typeof MOCK_TEACHERS[0], 'id' | 'createdAt' | 'updatedAt'>): Promise<TeacherProfile> {
  console.log('[ArchiveRepo] createTeacher');
  const newTeacher = {
    id: generateId(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_TEACHERS.push(newTeacher);
  return toTeacherProfile(newTeacher);
}

export async function updateTeacher(id: string, data: Partial<typeof MOCK_TEACHERS[0]> & { classAssignments?: Array<{ classId: string; isHead: boolean }> }): Promise<TeacherProfile | null> {
  console.log('[ArchiveRepo] updateTeacher:', id);
  const index = MOCK_TEACHERS.findIndex((t) => t.id === id);
  if (index === -1) return null;

  const { classAssignments, ...teacherData } = data;

  MOCK_TEACHERS[index] = { ...MOCK_TEACHERS[index], ...teacherData, updatedAt: new Date().toISOString() };

  if (classAssignments) {
    MOCK_TEACHER_CLASSES = MOCK_TEACHER_CLASSES.filter((tc) => tc.teacherId !== id);
    for (const assn of classAssignments) {
      MOCK_TEACHER_CLASSES.push({
        id: generateId(),
        teacherId: id,
        classId: assn.classId,
        isHead: assn.isHead,
        createdAt: new Date().toISOString(),
      });
    }
  }

  return toTeacherProfile(MOCK_TEACHERS[index]);
}
