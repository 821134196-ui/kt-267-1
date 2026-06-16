import { z } from 'zod';

/**
 * 晨检/午检类型枚举
 */
export enum CheckupType {
  MORNING = 'MORNING',
  NOON = 'NOON',
}

/**
 * 健康状态枚举
 */
export enum HealthStatus {
  HEALTHY = 'HEALTHY',
  OBSERVATION = 'OBSERVATION',
  ABNORMAL = 'ABNORMAL',
}

/**
 * 异常事件类型枚举
 */
export enum IncidentType {
  FEVER = 'FEVER',
  COUGH = 'COUGH',
  VOMITING = 'VOMITING',
  DIARRHEA = 'DIARRHEA',
  INJURY = 'INJURY',
  SKIN_RASH = 'SKIN_RASH',
  ALLERGY = 'ALLERGY',
  OTHER = 'OTHER',
}

/**
 * 提醒类型枚举
 */
export enum ReminderType {
  VACCINE = 'VACCINE',
  PHYSICAL_EXAM = 'PHYSICAL_EXAM',
  MEDICATION = 'MEDICATION',
  FOLLOW_UP = 'FOLLOW_UP',
  OTHER = 'OTHER',
}

/**
 * 提醒状态枚举
 */
export enum ReminderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

/**
 * 晨午检创建Schema
 */
export const CreateCheckupSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  checkupType: z.nativeEnum(CheckupType, {
    required_error: '请选择检查类型',
    invalid_type_error: '检查类型不正确',
  }),
  temperature: z.coerce.number().min(30, '体温超出正常范围').max(45, '体温超出正常范围'),
  weight: z.coerce.number().positive('体重必须为正数').optional(),
  healthStatus: z.nativeEnum(HealthStatus, {
    required_error: '请选择健康状态',
  }),
  symptoms: z.array(z.string()).optional(),
  throatCondition: z.string().optional(),
  handFootCondition: z.string().optional(),
  skinCondition: z.string().optional(),
  mentalState: z.string().optional(),
  remarks: z.string().max(500, '备注不能超过500字').optional(),
  images: z.array(z.string().url('图片地址格式不正确')).optional(),
});

/**
 * 晨午检修改Schema
 */
export const UpdateCheckupSchema = CreateCheckupSchema.partial();

/**
 * 晨午检查询Schema
 */
export const CheckupQuerySchema = z.object({
  childId: z.string().optional(),
  classId: z.string().optional(),
  checkupType: z.nativeEnum(CheckupType).optional(),
  healthStatus: z.nativeEnum(HealthStatus).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/**
 * 喂药记录创建Schema
 */
export const CreateMedicationSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  medicineName: z.string().min(1, '药品名称不能为空').max(100, '药品名称不能超过100字'),
  dosage: z.string().min(1, '剂量不能为空').max(50, '剂量不能超过50字'),
  administrationRoute: z.string().min(1, '给药方式不能为空'),
  frequency: z.string().optional(),
  prescribedTime: z.array(z.string()).min(1, '请至少指定一次服药时间'),
  startDate: z.string().min(1, '开始日期不能为空'),
  endDate: z.string().min(1, '结束日期不能为空'),
  instructions: z.string().max(500, '用药说明不能超过500字').optional(),
  guardianConsent: z.boolean().default(false),
  consentImage: z.string().url('授权书图片地址格式不正确').optional(),
});

/**
 * 喂药记录修改Schema
 */
export const UpdateMedicationSchema = CreateMedicationSchema.partial().omit({ childId: true });

/**
 * 喂药执行记录Schema
 */
export const AdministerMedicationSchema = z.object({
  administeredTime: z.string().min(1, '给药时间不能为空'),
  administeredBy: z.string().min(1, '给药人ID不能为空'),
  actualDosage: z.string().optional(),
  notes: z.string().max(200, '备注不能超过200字').optional(),
  images: z.array(z.string().url('图片地址格式不正确')).optional(),
});

/**
 * 喂药记录查询Schema
 */
export const MedicationQuerySchema = z.object({
  childId: z.string().optional(),
  classId: z.string().optional(),
  status: z.enum(['ACTIVE', 'COMPLETED', 'DISCONTINUED']).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/**
 * 异常事件创建Schema
 */
export const CreateIncidentSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  incidentType: z.nativeEnum(IncidentType, {
    required_error: '请选择事件类型',
  }),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
    required_error: '请选择严重程度',
  }),
  incidentTime: z.string().min(1, '事件发生时间不能为空'),
  location: z.string().min(1, '发生地点不能为空'),
  description: z.string().min(10, '事件描述至少10个字').max(1000, '事件描述不能超过1000字'),
  symptoms: z.array(z.string()).optional(),
  measuresTaken: z.array(z.string()).optional(),
  notifiedGuardians: z.array(z.string()).optional(),
  notifiedTime: z.string().optional(),
  notifiedMethod: z.enum(['PHONE', 'MESSAGE', 'IN_PERSON', 'OTHER']).optional(),
  medicalAttention: z.boolean().default(false),
  medicalDetails: z.string().optional(),
  images: z.array(z.string().url('图片地址格式不正确')).optional(),
  followUpRequired: z.boolean().default(false),
  followUpNotes: z.string().optional(),
});

/**
 * 异常事件修改Schema
 */
export const UpdateIncidentSchema = CreateIncidentSchema.partial();

/**
 * 异常事件查询Schema
 */
export const IncidentQuerySchema = z.object({
  childId: z.string().optional(),
  classId: z.string().optional(),
  incidentType: z.nativeEnum(IncidentType).optional(),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/**
 * 健康提醒创建Schema
 */
export const CreateReminderSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  reminderType: z.nativeEnum(ReminderType, {
    required_error: '请选择提醒类型',
  }),
  title: z.string().min(1, '提醒标题不能为空').max(100, '提醒标题不能超过100字'),
  description: z.string().max(500, '描述不能超过500字').optional(),
  scheduledDate: z.string().min(1, '计划日期不能为空'),
  scheduledTime: z.string().optional(),
  repeatInterval: z.enum(['NONE', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']).default('NONE'),
  repeatCount: z.coerce.number().int().min(0).default(0),
  status: z.nativeEnum(ReminderStatus).default(ReminderStatus.PENDING),
  assignedTo: z.array(z.string()).optional(),
  attachments: z.array(z.string().url('附件地址格式不正确')).optional(),
});

/**
 * 健康提醒修改Schema
 */
export const UpdateReminderSchema = CreateReminderSchema.partial();

/**
 * 生长记录创建Schema
 */
export const CreateGrowthRecordSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  measurementDate: z.string().min(1, '测量日期不能为空'),
  heightCm: z.coerce.number().positive('身高必须为正数').max(200, '身高超出正常范围'),
  weightKg: z.coerce.number().positive('体重必须为正数').max(100, '体重超出正常范围'),
  headCircumferenceCm: z.coerce.number().positive('头围必须为正数').max(100, '头围超出正常范围').optional(),
  bmi: z.coerce.number().optional(),
  notes: z.string().max(200, '备注不能超过200字').optional(),
});

/**
 * 生长曲线查询Schema
 */
export const GrowthQuerySchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  metricType: z.enum(['HEIGHT', 'WEIGHT', 'BMI', 'HEAD_CIRCUMFERENCE', 'ALL']).default('ALL'),
});

/**
 * 健康记录ID参数Schema
 */
export const HealthIdParamSchema = z.object({
  id: z.string().min(1, '记录ID不能为空'),
});

/**
 * 晨午检记录接口
 */
export interface CheckupRecord {
  id: string;
  childId: string;
  childName?: string;
  classId?: string;
  className?: string;
  checkupType: CheckupType;
  checkupDate: string;
  checkupTime: string;
  temperature: number;
  weight?: number;
  healthStatus: HealthStatus;
  symptoms: string[];
  throatCondition?: string;
  handFootCondition?: string;
  skinCondition?: string;
  mentalState?: string;
  remarks?: string;
  images: string[];
  checkedBy: string;
  checkedByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 喂药记录接口
 */
export interface MedicationRecord {
  id: string;
  childId: string;
  childName?: string;
  classId?: string;
  className?: string;
  medicineName: string;
  dosage: string;
  administrationRoute: string;
  frequency?: string;
  prescribedTimes: string[];
  startDate: string;
  endDate: string;
  instructions?: string;
  guardianConsent: boolean;
  consentImage?: string;
  status: 'ACTIVE' | 'COMPLETED' | 'DISCONTINUED';
  administrationLogs: MedicationLog[];
  createdBy: string;
  createdByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 喂药执行日志接口
 */
export interface MedicationLog {
  id: string;
  medicationId: string;
  scheduledTime: string;
  administeredTime?: string;
  administeredBy?: string;
  administeredByName?: string;
  actualDosage?: string;
  notes?: string;
  images: string[];
  status: 'PENDING' | 'ADMINISTERED' | 'SKIPPED' | 'MISSED';
}

/**
 * 异常事件接口
 */
export interface IncidentRecord {
  id: string;
  childId: string;
  childName?: string;
  classId?: string;
  className?: string;
  incidentType: IncidentType;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  incidentTime: string;
  location: string;
  description: string;
  symptoms: string[];
  measuresTaken: string[];
  notifiedGuardians: string[];
  notifiedTime?: string;
  notifiedMethod?: 'PHONE' | 'MESSAGE' | 'IN_PERSON' | 'OTHER';
  medicalAttention: boolean;
  medicalDetails?: string;
  images: string[];
  followUpRequired: boolean;
  followUpNotes?: string;
  reportedBy: string;
  reportedByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 健康提醒接口
 */
export interface HealthReminder {
  id: string;
  childId: string;
  childName?: string;
  classId?: string;
  className?: string;
  reminderType: ReminderType;
  title: string;
  description?: string;
  scheduledDate: string;
  scheduledTime?: string;
  repeatInterval: 'NONE' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
  repeatCount: number;
  status: ReminderStatus;
  assignedTo: string[];
  attachments: string[];
  completedAt?: string;
  completedBy?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 生长记录接口
 */
export interface GrowthRecord {
  id: string;
  childId: string;
  childName?: string;
  measurementDate: string;
  heightCm: number;
  weightKg: number;
  headCircumferenceCm?: number;
  bmi?: number;
  heightPercentile?: number;
  weightPercentile?: number;
  bmiPercentile?: number;
  notes?: string;
  recordedBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 生长曲线数据点接口
 */
export interface GrowthTrendPoint {
  date: string;
  value: number;
  percentile?: number;
}

/**
 * 生长曲线数据接口
 */
export interface GrowthChartData {
  childId: string;
  childName: string;
  gender: 'MALE' | 'FEMALE';
  birthDate: string;
  ageMonths: number;
  heightTrend: GrowthTrendPoint[];
  weightTrend: GrowthTrendPoint[];
  bmiTrend: GrowthTrendPoint[];
  headCircumferenceTrend: GrowthTrendPoint[];
  latestRecord?: GrowthRecord;
  referencePercentiles: {
    p3: GrowthTrendPoint[];
    p15: GrowthTrendPoint[];
    p50: GrowthTrendPoint[];
    p85: GrowthTrendPoint[];
    p97: GrowthTrendPoint[];
  };
}

/**
 * 孩子健康概览接口
 */
export interface ChildHealthOverview {
  childId: string;
  childName: string;
  avatar?: string;
  className?: string;
  latestCheckup?: {
    type: CheckupType;
    date: string;
    temperature: number;
    status: HealthStatus;
  };
  activeMedications: number;
  recentIncidents: number;
  upcomingReminders: number;
  latestGrowth?: {
    date: string;
    heightCm: number;
    weightKg: number;
    bmi?: number;
  };
  allergyCount: number;
}

/**
 * 健康统计接口
 */
export interface HealthStatistics {
  dateRange: {
    start: string;
    end: string;
  };
  checkupStats: {
    total: number;
    morningCount: number;
    noonCount: number;
    healthyCount: number;
    observationCount: number;
    abnormalCount: number;
    feverCount: number;
  };
  incidentStats: {
    total: number;
    byType: Record<IncidentType, number>;
    bySeverity: Record<string, number>;
    medicalAttentionCount: number;
  };
  medicationStats: {
    activeCount: number;
    administeredCount: number;
    adherenceRate: number;
  };
  reminderStats: {
    total: number;
    pendingCount: number;
    completedCount: number;
    overdueCount: number;
  };
}

/**
 * 晨午检类型标签映射
 */
export const CHECKUP_TYPE_LABELS: Record<CheckupType, string> = {
  [CheckupType.MORNING]: '晨检',
  [CheckupType.NOON]: '午检',
};

/**
 * 健康状态标签映射
 */
export const HEALTH_STATUS_LABELS: Record<HealthStatus, string> = {
  [HealthStatus.HEALTHY]: '健康',
  [HealthStatus.OBSERVATION]: '观察',
  [HealthStatus.ABNORMAL]: '异常',
};

/**
 * 异常事件类型标签映射
 */
export const INCIDENT_TYPE_LABELS: Record<IncidentType, string> = {
  [IncidentType.FEVER]: '发热',
  [IncidentType.COUGH]: '咳嗽',
  [IncidentType.VOMITING]: '呕吐',
  [IncidentType.DIARRHEA]: '腹泻',
  [IncidentType.INJURY]: '受伤',
  [IncidentType.SKIN_RASH]: '皮疹',
  [IncidentType.ALLERGY]: '过敏',
  [IncidentType.OTHER]: '其他',
};

/**
 * 严重程度标签映射
 */
export const SEVERITY_LABELS: Record<string, string> = {
  LOW: '轻微',
  MEDIUM: '中等',
  HIGH: '严重',
  CRITICAL: '危急',
};

/**
 * 提醒类型标签映射
 */
export const REMINDER_TYPE_LABELS: Record<ReminderType, string> = {
  [ReminderType.VACCINE]: '疫苗接种',
  [ReminderType.PHYSICAL_EXAM]: '体检',
  [ReminderType.MEDICATION]: '用药提醒',
  [ReminderType.FOLLOW_UP]: '复诊',
  [ReminderType.OTHER]: '其他',
};

/**
 * 提醒状态标签映射
 */
export const REMINDER_STATUS_LABELS: Record<ReminderStatus, string> = {
  [ReminderStatus.PENDING]: '待处理',
  [ReminderStatus.COMPLETED]: '已完成',
  [ReminderStatus.OVERDUE]: '已逾期',
  [ReminderStatus.CANCELLED]: '已取消',
};

export type CreateCheckupInput = z.infer<typeof CreateCheckupSchema>;
export type UpdateCheckupInput = z.infer<typeof UpdateCheckupSchema>;
export type CheckupQueryInput = z.infer<typeof CheckupQuerySchema>;
export type CreateMedicationInput = z.infer<typeof CreateMedicationSchema>;
export type UpdateMedicationInput = z.infer<typeof UpdateMedicationSchema>;
export type AdministerMedicationInput = z.infer<typeof AdministerMedicationSchema>;
export type MedicationQueryInput = z.infer<typeof MedicationQuerySchema>;
export type CreateIncidentInput = z.infer<typeof CreateIncidentSchema>;
export type UpdateIncidentInput = z.infer<typeof UpdateIncidentSchema>;
export type IncidentQueryInput = z.infer<typeof IncidentQuerySchema>;
export type CreateReminderInput = z.infer<typeof CreateReminderSchema>;
export type UpdateReminderInput = z.infer<typeof UpdateReminderSchema>;
export type CreateGrowthRecordInput = z.infer<typeof CreateGrowthRecordSchema>;
export type GrowthQueryInput = z.infer<typeof GrowthQuerySchema>;
