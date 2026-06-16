/**
 * 照护记录模块 DTO 定义
 * 包含照护记录、Schema管理相关的数据结构和Zod校验Schema
 */
import { z } from 'zod';
import { CareRecordType } from './care.schema';

/**
 * 照护记录
 */
export interface CareRecord {
  id: string;
  childId: string;
  childName?: string;
  classId: string;
  className?: string;
  teacherId: string;
  teacherName?: string;
  recordType: CareRecordType | string;
  recordTypeLabel?: string;
  recordedAt: string;
  payload: any;
  note?: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * 创建照护记录请求 Schema
 */
export const CreateCareRecordSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  classId: z.string().min(1, '班级ID不能为空'),
  recordType: z.string().min(1, '记录类型不能为空'),
  recordedAt: z.string().optional(),
  payload: z.record(z.any()).min(1, { message: 'Payload不能为空' }),
  note: z.string().optional(),
  attachments: z.array(z.string()).optional(),
});

export type CreateCareRecordRequest = z.infer<typeof CreateCareRecordSchema>;

/**
 * 更新照护记录请求 Schema
 */
export const UpdateCareRecordSchema = z.object({
  payload: z.record(z.any()).optional(),
  note: z.string().optional(),
  attachments: z.array(z.string()).optional(),
  recordedAt: z.string().optional(),
});

export type UpdateCareRecordRequest = z.infer<typeof UpdateCareRecordSchema>;

/**
 * 批量打卡请求 Schema
 */
export const BatchCareRecordSchema = z.object({
  childIds: z.array(z.string()).min(1, '至少选择一个孩子'),
  classId: z.string().min(1, '班级ID不能为空'),
  recordType: z.string().min(1, '记录类型不能为空'),
  recordedAt: z.string().optional(),
  payload: z.record(z.any()),
  note: z.string().optional(),
});

export type BatchCareRecordRequest = z.infer<typeof BatchCareRecordSchema>;

/**
 * 照护记录查询参数 Schema
 */
export const CareRecordQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(500).optional().default(50),
  classId: z.string().optional(),
  childId: z.string().optional(),
  recordType: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  date: z.string().optional(),
  sortBy: z.string().optional().default('recordedAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type CareRecordQueryParams = z.infer<typeof CareRecordQuerySchema>;

/**
 * 创建/更新CareSchema请求 Schema
 */
export const CreateCareSchemaSchema = z.object({
  typeName: z.string().min(1, '类型名称不能为空'),
  label: z.string().min(1, '显示标签不能为空'),
  description: z.string().optional(),
  fields: z.record(z.any()),
  icon: z.string().optional(),
  color: z.string().optional(),
  enabled: z.boolean().optional().default(true),
});

export type CreateCareSchemaRequest = z.infer<typeof CreateCareSchemaSchema>;

export const UpdateCareSchemaSchema = CreateCareSchemaSchema.partial();

export type UpdateCareSchemaRequest = z.infer<typeof UpdateCareSchemaSchema>;

/**
 * 班级当日照护汇总
 */
export interface DailyClassSummary {
  classId: string;
  className: string;
  date: string;
  totalRecords: number;
  recordsByType: Record<string, number>;
  childrenWithRecords: number;
  childrenTotal: number;
  mealRecords: Array<{
    childId: string;
    childName: string;
    records: CareRecord[];
  }>;
  typeStats: Array<{
    type: string;
    label: string;
    count: number;
    childrenCount: number;
  }>;
}

/**
 * 单个孩子当日记录时间轴
 */
export interface ChildDailyTimeline {
  childId: string;
  childName: string;
  className?: string;
  date: string;
  records: CareRecord[];
  summary: {
    meal: { count: number; appetite: number; totalPortions: number };
    nap: { count: number; totalMinutes: number; avgQuality: string };
    water: { count: number; totalMl: number };
    toilet: { count: number };
    emotion: { count: number; dominantMood: string };
    temperature: { count: number; avgValue: number; abnormalCount: number };
  };
}
