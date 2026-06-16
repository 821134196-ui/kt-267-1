/**
 * 档案模块 DTO 定义
 * 包含园所、班级、婴幼儿、教师档案相关的数据结构和Zod校验Schema
 */
import { z } from 'zod';

/**
 * 园所信息
 */
export interface Kindergarten {
  id: string;
  name: string;
  address?: string;
  contact?: string;
  phone?: string;
  logo?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 更新园所请求 Schema
 */
export const UpdateKindergartenSchema = z.object({
  name: z.string().min(1, '园所名称不能为空').max(100, '园所名称最多100字符'),
  address: z.string().max(200, '地址最多200字符').optional(),
  contact: z.string().max(50, '联系人最多50字符').optional(),
  phone: z.string().regex(/^1[3-9]\d{9}$/, '请输入有效的手机号码').optional(),
  logo: z.string().url('请输入有效的Logo URL').optional(),
});

export type UpdateKindergartenRequest = z.infer<typeof UpdateKindergartenSchema>;

/**
 * 班级信息
 */
export interface ClassInfo {
  id: string;
  name: string;
  grade?: string;
  capacity?: number;
  kindergartenId: string;
  teacherCount?: number;
  childCount?: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * 创建班级请求 Schema
 */
export const CreateClassSchema = z.object({
  name: z.string().min(1, '班级名称不能为空').max(50, '班级名称最多50字符'),
  grade: z.string().max(20, '年级最多20字符').optional(),
  capacity: z.coerce.number().int().min(1).max(100).optional().default(30),
});

export type CreateClassRequest = z.infer<typeof CreateClassSchema>;

/**
 * 更新班级请求 Schema
 */
export const UpdateClassSchema = CreateClassSchema.partial();

export type UpdateClassRequest = z.infer<typeof UpdateClassSchema>;

/**
 * 班级列表查询参数 Schema
 */
export const ClassQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(20),
  keyword: z.string().optional(),
  grade: z.string().optional(),
});

export type ClassQueryParams = z.infer<typeof ClassQuerySchema>;

/**
 * 过敏原
 */
export interface Allergen {
  id: string;
  childId: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  note?: string;
  createdAt: string;
}

/**
 * 用药须知
 */
export interface MedicationNote {
  id: string;
  childId: string;
  drugName: string;
  dose: string;
  frequency: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 紧急联系人
 */
export interface EmergencyContact {
  id: string;
  childId: string;
  name: string;
  phone: string;
  relation: string;
  createdAt: string;
}

/**
 * 监护人信息
 */
export interface GuardianInfo {
  id: string;
  parentId: string;
  childId: string;
  relation: string;
  isPrimary: boolean;
  parentName?: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

/**
 * 婴幼儿档案详情
 */
export interface ChildDetail {
  id: string;
  name: string;
  birth?: string;
  gender?: string;
  avatar?: string;
  inviteCode: string;
  classId?: string;
  className?: string;
  age?: string;
  guardianChildren: GuardianInfo[];
  allergens: Allergen[];
  medicationNotes: MedicationNote[];
  emergencyContacts: EmergencyContact[];
  createdAt: string;
  updatedAt: string;
}

/**
 * 婴幼儿档案列表项
 */
export interface ChildListItem {
  id: string;
  name: string;
  birth?: string;
  gender?: string;
  avatar?: string;
  classId?: string;
  className?: string;
  age?: string;
  inviteCode: string;
  guardianCount: number;
  createdAt: string;
}

/**
 * 创建婴幼儿请求 Schema
 */
export const CreateChildSchema = z.object({
  name: z.string().min(1, '姓名不能为空').max(50, '姓名最多50字符'),
  birth: z.string().optional(),
  gender: z.enum(['男', '女']).optional(),
  avatar: z.string().url('请输入有效的头像URL').optional(),
  classId: z.string().optional(),
  emergencyContacts: z.array(z.object({
    name: z.string().min(1),
    phone: z.string().regex(/^1[3-9]\d{9}$/),
    relation: z.string().min(1),
  })).optional(),
});

export type CreateChildRequest = z.infer<typeof CreateChildSchema>;

/**
 * 更新婴幼儿请求 Schema
 */
export const UpdateChildSchema = CreateChildSchema.partial();

export type UpdateChildRequest = z.infer<typeof UpdateChildSchema>;

/**
 * 婴幼儿列表查询参数 Schema
 */
export const ChildQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(200).optional().default(30),
  keyword: z.string().optional(),
  classId: z.string().optional(),
  gender: z.string().optional(),
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type ChildQueryParams = z.infer<typeof ChildQuerySchema>;

/**
 * 添加监护人请求 Schema
 */
export const AddGuardianSchema = z.object({
  parentId: z.string().min(1, '家长ID不能为空'),
  relation: z.string().min(1, '亲属关系不能为空'),
  isPrimary: z.boolean().optional().default(false),
});

export type AddGuardianRequest = z.infer<typeof AddGuardianSchema>;

/**
 * 添加过敏原请求 Schema
 */
export const AddAllergenSchema = z.object({
  name: z.string().min(1, '过敏原名称不能为空'),
  severity: z.enum(['mild', 'moderate', 'severe'], { required_error: '请选择严重程度' }),
  note: z.string().optional(),
});

export type AddAllergenRequest = z.infer<typeof AddAllergenSchema>;

/**
 * 添加用药须知请求 Schema
 */
export const AddMedicationNoteSchema = z.object({
  drugName: z.string().min(1, '药品名称不能为空'),
  dose: z.string().min(1, '剂量不能为空'),
  frequency: z.string().min(1, '服用频次不能为空'),
  note: z.string().optional(),
});

export type AddMedicationNoteRequest = z.infer<typeof AddMedicationNoteSchema>;

/**
 * 教师档案信息
 */
export interface TeacherProfile {
  id: string;
  userId: string;
  username: string;
  employeeNo?: string;
  subject?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  classAssignments: Array<{
    classId: string;
    className: string;
    isHead: boolean;
  }>;
  createdAt: string;
  updatedAt: string;
}

/**
 * 创建教师请求 Schema
 */
export const CreateTeacherSchema = z.object({
  username: z.string().min(2, '用户名至少2个字符').max(50),
  password: z.string().min(6, '密码至少6个字符'),
  phone: z.string().regex(/^1[3-9]\d{9}$/, '请输入有效的手机号码').optional(),
  email: z.string().email('请输入有效的邮箱').optional(),
  employeeNo: z.string().max(50, '工号最多50字符').optional(),
  subject: z.string().max(50, '科目最多50字符').optional(),
  classAssignments: z.array(z.object({
    classId: z.string().min(1),
    isHead: z.boolean().optional().default(false),
  })).optional(),
});

export type CreateTeacherRequest = z.infer<typeof CreateTeacherSchema>;

/**
 * 更新教师请求 Schema
 */
export const UpdateTeacherSchema = z.object({
  phone: z.string().regex(/^1[3-9]\d{9}$/).optional(),
  email: z.string().email().optional(),
  employeeNo: z.string().optional(),
  subject: z.string().optional(),
  classAssignments: z.array(z.object({
    classId: z.string(),
    isHead: z.boolean().optional().default(false),
  })).optional(),
});

export type UpdateTeacherRequest = z.infer<typeof UpdateTeacherSchema>;

/**
 * 教师列表查询参数 Schema
 */
export const TeacherQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(20),
  keyword: z.string().optional(),
  subject: z.string().optional(),
  classId: z.string().optional(),
});

export type TeacherQueryParams = z.infer<typeof TeacherQuerySchema>;
