import { z } from 'zod';

/**
 * 相册类型枚举
 */
export enum AlbumType {
  CLASS = 'CLASS',
  ACTIVITY = 'ACTIVITY',
  DAILY = 'DAILY',
  EVENT = 'EVENT',
}

/**
 * 公告类型枚举
 */
export enum NoticeType {
  SYSTEM = 'SYSTEM',
  KINDERGARTEN = 'KINDERGARTEN',
  CLASS = 'CLASS',
  EMERGENCY = 'EMERGENCY',
}

/**
 * 公告重要性枚举
 */
export enum NoticePriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

/**
 * 请假类型枚举
 */
export enum LeaveType {
  SICK = 'SICK',
  PERSONAL = 'PERSONAL',
  VACATION = 'VACATION',
  OTHER = 'OTHER',
}

/**
 * 请假状态枚举
 */
export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

/**
 * 接送授权类型枚举
 */
export enum PickupAuthType {
  TEMPORARY = 'TEMPORARY',
  LONG_TERM = 'LONG_TERM',
}

/**
 * 问卷状态枚举
 */
export enum SurveyStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  CLOSED = 'CLOSED',
  ARCHIVED = 'ARCHIVED',
}

/**
 * 问卷题型枚举
 */
export enum QuestionType {
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TEXT = 'TEXT',
  RATING = 'RATING',
  DATE = 'DATE',
}

/**
 * ========== 相册模块 Schema ==========
 */

export const CreateAlbumSchema = z.object({
  name: z.string().min(1, '相册名称不能为空').max(50, '相册名称不能超过50字'),
  type: z.nativeEnum(AlbumType, { required_error: '请选择相册类型' }),
  classId: z.string().optional(),
  coverImage: z.string().url('封面图片地址格式不正确').optional(),
  description: z.string().max(200, '描述不能超过200字').optional(),
  tags: z.array(z.string()).optional(),
});

export const UpdateAlbumSchema = CreateAlbumSchema.partial();

export const UploadPhotoSchema = z.object({
  albumId: z.string().min(1, '相册ID不能为空'),
  imageUrl: z.string().url('图片地址格式不正确'),
  caption: z.string().max(100, '图片说明不能超过100字').optional(),
  childIds: z.array(z.string()).optional(),
});

export const AlbumQuerySchema = z.object({
  classId: z.string().optional(),
  type: z.nativeEnum(AlbumType).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const PhotoIdParamSchema = z.object({
  albumId: z.string().min(1, '相册ID不能为空'),
  photoId: z.string().min(1, '照片ID不能为空'),
});

/**
 * ========== 公告模块 Schema ==========
 */

export const CreateNoticeSchema = z.object({
  title: z.string().min(1, '公告标题不能为空').max(100, '公告标题不能超过100字'),
  type: z.nativeEnum(NoticeType, { required_error: '请选择公告类型' }),
  priority: z.nativeEnum(NoticePriority).default(NoticePriority.NORMAL),
  content: z.string().min(10, '公告内容至少10个字').max(5000, '公告内容不能超过5000字'),
  classIds: z.array(z.string()).optional(),
  targetRoles: z.array(z.enum(['PRINCIPAL', 'TEACHER', 'PARENT'])).optional(),
  attachments: z.array(z.object({
    name: z.string(),
    url: z.string().url('附件地址格式不正确'),
    size: z.coerce.number().optional(),
  })).optional(),
  scheduledPublishAt: z.string().optional(),
  needConfirmation: z.boolean().default(false),
});

export const UpdateNoticeSchema = CreateNoticeSchema.partial().omit({ type: true });

export const NoticeQuerySchema = z.object({
  type: z.nativeEnum(NoticeType).optional(),
  priority: z.nativeEnum(NoticePriority).optional(),
  classId: z.string().optional(),
  publishedOnly: z.coerce.boolean().default(true),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const NoticeConfirmSchema = z.object({
  confirmedAt: z.string().optional(),
  remark: z.string().max(200, '备注不能超过200字').optional(),
});

/**
 * ========== 请假模块 Schema ==========
 */

export const CreateLeaveSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  leaveType: z.nativeEnum(LeaveType, { required_error: '请选择请假类型' }),
  startDate: z.string().min(1, '开始日期不能为空'),
  endDate: z.string().min(1, '结束日期不能为空'),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  reason: z.string().min(5, '请假理由至少5个字').max(500, '请假理由不能超过500字'),
  attachmentUrls: z.array(z.string().url('附件地址格式不正确')).optional(),
});

export const UpdateLeaveSchema = CreateLeaveSchema.partial().omit({ childId: true });

export const LeaveReviewSchema = z.object({
  action: z.enum(['APPROVE', 'REJECT'], { required_error: '请选择审批操作' }),
  comment: z.string().max(200, '审批意见不能超过200字').optional(),
});

export const LeaveQuerySchema = z.object({
  childId: z.string().optional(),
  classId: z.string().optional(),
  status: z.nativeEnum(LeaveStatus).optional(),
  leaveType: z.nativeEnum(LeaveType).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/**
 * ========== 接送授权模块 Schema ==========
 */

export const CreatePickupAuthSchema = z.object({
  childId: z.string().min(1, '孩子ID不能为空'),
  authType: z.nativeEnum(PickupAuthType, { required_error: '请选择授权类型' }),
  authorizedPersonName: z.string().min(1, '被授权人姓名不能为空').max(20, '姓名不能超过20字'),
  authorizedPersonPhone: z.string().regex(/^1[3-9]\d{9}$/, '手机号格式不正确'),
  relation: z.string().min(1, '与孩子关系不能为空').max(20, '关系描述不能超过20字'),
  idCardNumber: z.string().optional(),
  startDate: z.string().min(1, '生效日期不能为空'),
  endDate: z.string().optional(),
  weekdays: z.array(z.enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])).optional(),
  timeRange: z.object({
    start: z.string(),
    end: z.string(),
  }).optional(),
  avatarUrl: z.string().url('头像地址格式不正确').optional(),
  notes: z.string().max(200, '备注不能超过200字').optional(),
});

export const UpdatePickupAuthSchema = CreatePickupAuthSchema.partial().omit({ childId: true });

export const PickupAuthQuerySchema = z.object({
  childId: z.string().optional(),
  classId: z.string().optional(),
  authType: z.nativeEnum(PickupAuthType).optional(),
  activeOnly: z.coerce.boolean().default(true),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(50),
});

/**
 * ========== 问卷模块 Schema ==========
 */

export const QuestionSchema = z.object({
  id: z.string(),
  type: z.nativeEnum(QuestionType),
  title: z.string().min(1, '题目标题不能为空'),
  required: z.boolean().default(false),
  options: z.array(z.object({
    label: z.string(),
    value: z.string(),
  })).optional(),
  maxRating: z.coerce.number().int().min(3).max(10).optional(),
  placeholder: z.string().optional(),
  sortOrder: z.coerce.number().int().min(0),
});

export const CreateSurveySchema = z.object({
  title: z.string().min(1, '问卷标题不能为空').max(100, '问卷标题不能超过100字'),
  description: z.string().max(500, '描述不能超过500字').optional(),
  classIds: z.array(z.string()).optional(),
  targetRoles: z.array(z.enum(['PRINCIPAL', 'TEACHER', 'PARENT'])).optional(),
  questions: z.array(QuestionSchema).min(1, '至少添加一道题目'),
  status: z.nativeEnum(SurveyStatus).default(SurveyStatus.DRAFT),
  startAt: z.string().optional(),
  endAt: z.string().optional(),
  allowAnonymous: z.boolean().default(false),
  allowMultiple: z.boolean().default(false),
});

export const UpdateSurveySchema = CreateSurveySchema.partial();

export const SubmitSurveySchema = z.object({
  surveyId: z.string().min(1, '问卷ID不能为空'),
  answers: z.array(z.object({
    questionId: z.string(),
    value: z.union([z.string(), z.array(z.string()), z.coerce.number()]),
  })).min(1, '请至少回答一道题目'),
});

export const SurveyQuerySchema = z.object({
  classId: z.string().optional(),
  status: z.nativeEnum(SurveyStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/**
 * 互动ID参数Schema
 */
export const InteractionIdParamSchema = z.object({
  id: z.string().min(1, 'ID不能为空'),
});

/**
 * ========== 接口定义 ==========
 */

/**
 * 相册接口
 */
export interface Album {
  id: string;
  name: string;
  type: AlbumType;
  classId?: string;
  className?: string;
  coverImage?: string;
  description?: string;
  tags: string[];
  photoCount: number;
  photos: AlbumPhoto[];
  createdBy: string;
  createdByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 相册照片接口
 */
export interface AlbumPhoto {
  id: string;
  albumId: string;
  imageUrl: string;
  caption?: string;
  childIds: string[];
  childNames?: string[];
  uploadedBy: string;
  uploadedByName?: string;
  uploadedAt: string;
  likeCount: number;
  likedBy: string[];
  commentCount: number;
}

/**
 * 公告接口
 */
export interface Notice {
  id: string;
  title: string;
  type: NoticeType;
  priority: NoticePriority;
  content: string;
  summary?: string;
  classIds: string[];
  classNames?: string[];
  targetRoles: string[];
  attachments: Array<{ name: string; url: string; size?: number }>;
  coverImage?: string;
  createdBy: string;
  createdByName?: string;
  status: 'PUBLISHED' | 'SCHEDULED' | 'DRAFT' | 'REVOKED';
  scheduledPublishAt?: string;
  publishedAt?: string;
  needConfirmation: boolean;
  confirmations: NoticeConfirmation[];
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * 公告确认记录
 */
export interface NoticeConfirmation {
  id: string;
  noticeId: string;
  userId: string;
  userName?: string;
  userRole?: string;
  confirmedAt: string;
  remark?: string;
}

/**
 * 请假申请接口
 */
export interface LeaveApplication {
  id: string;
  childId: string;
  childName?: string;
  classId?: string;
  className?: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  durationDays: number;
  reason: string;
  attachmentUrls: string[];
  status: LeaveStatus;
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  reviewComment?: string;
  appliedBy: string;
  appliedByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 接送授权接口
 */
export interface PickupAuthorization {
  id: string;
  childId: string;
  childName?: string;
  classId?: string;
  className?: string;
  authType: PickupAuthType;
  authorizedPersonName: string;
  authorizedPersonPhone: string;
  relation: string;
  idCardNumber?: string;
  startDate: string;
  endDate?: string;
  weekdays?: string[];
  timeRange?: { start: string; end: string };
  avatarUrl?: string;
  notes?: string;
  isActive: boolean;
  createdBy: string;
  createdByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 问卷接口
 */
export interface Survey {
  id: string;
  title: string;
  description?: string;
  classIds: string[];
  classNames?: string[];
  targetRoles: string[];
  questions: SurveyQuestion[];
  status: SurveyStatus;
  startAt?: string;
  endAt?: string;
  allowAnonymous: boolean;
  allowMultiple: boolean;
  responseCount: number;
  createdBy: string;
  createdByName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 问卷题目接口
 */
export interface SurveyQuestion {
  id: string;
  type: QuestionType;
  title: string;
  required: boolean;
  options?: Array<{ label: string; value: string }>;
  maxRating?: number;
  placeholder?: string;
  sortOrder: number;
}

/**
 * 问卷回答接口
 */
export interface SurveyResponse {
  id: string;
  surveyId: string;
  respondentId: string;
  respondentName?: string;
  respondentRole?: string;
  isAnonymous: boolean;
  answers: Array<{
    questionId: string;
    questionTitle?: string;
    value: any;
  }>;
  submittedAt: string;
}

/**
 * 问卷统计接口
 */
export interface SurveyStatistics {
  surveyId: string;
  totalResponses: number;
  questionStats: Array<{
    questionId: string;
    questionTitle: string;
    questionType: QuestionType;
    optionStats?: Array<{ label: string; value: string; count: number; percentage: number }>;
    averageRating?: number;
    textAnswers?: string[];
  }>;
}

/**
 * 标签映射
 */
export const ALBUM_TYPE_LABELS: Record<AlbumType, string> = {
  [AlbumType.CLASS]: '班级相册',
  [AlbumType.ACTIVITY]: '活动相册',
  [AlbumType.DAILY]: '日常相册',
  [AlbumType.EVENT]: '节日相册',
};

export const NOTICE_TYPE_LABELS: Record<NoticeType, string> = {
  [NoticeType.SYSTEM]: '系统公告',
  [NoticeType.KINDERGARTEN]: '园所公告',
  [NoticeType.CLASS]: '班级通知',
  [NoticeType.EMERGENCY]: '紧急通知',
};

export const NOTICE_PRIORITY_LABELS: Record<NoticePriority, string> = {
  [NoticePriority.LOW]: '普通',
  [NoticePriority.NORMAL]: '一般',
  [NoticePriority.HIGH]: '重要',
  [NoticePriority.URGENT]: '紧急',
};

export const LEAVE_TYPE_LABELS: Record<LeaveType, string> = {
  [LeaveType.SICK]: '病假',
  [LeaveType.PERSONAL]: '事假',
  [LeaveType.VACATION]: '假期',
  [LeaveType.OTHER]: '其他',
};

export const LEAVE_STATUS_LABELS: Record<LeaveStatus, string> = {
  [LeaveStatus.PENDING]: '待审批',
  [LeaveStatus.APPROVED]: '已批准',
  [LeaveStatus.REJECTED]: '已拒绝',
  [LeaveStatus.CANCELLED]: '已取消',
};

export const PICKUP_AUTH_TYPE_LABELS: Record<PickupAuthType, string> = {
  [PickupAuthType.TEMPORARY]: '临时授权',
  [PickupAuthType.LONG_TERM]: '长期授权',
};

export const SURVEY_STATUS_LABELS: Record<SurveyStatus, string> = {
  [SurveyStatus.DRAFT]: '草稿',
  [SurveyStatus.PUBLISHED]: '已发布',
  [SurveyStatus.CLOSED]: '已关闭',
  [SurveyStatus.ARCHIVED]: '已归档',
};

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  [QuestionType.SINGLE_CHOICE]: '单选题',
  [QuestionType.MULTIPLE_CHOICE]: '多选题',
  [QuestionType.TEXT]: '文本题',
  [QuestionType.RATING]: '评分题',
  [QuestionType.DATE]: '日期题',
};

/**
 * 导出Zod类型
 */
export type CreateAlbumInput = z.infer<typeof CreateAlbumSchema>;
export type UpdateAlbumInput = z.infer<typeof UpdateAlbumSchema>;
export type UploadPhotoInput = z.infer<typeof UploadPhotoSchema>;
export type AlbumQueryInput = z.infer<typeof AlbumQuerySchema>;
export type CreateNoticeInput = z.infer<typeof CreateNoticeSchema>;
export type UpdateNoticeInput = z.infer<typeof UpdateNoticeSchema>;
export type NoticeQueryInput = z.infer<typeof NoticeQuerySchema>;
export type NoticeConfirmInput = z.infer<typeof NoticeConfirmSchema>;
export type CreateLeaveInput = z.infer<typeof CreateLeaveSchema>;
export type UpdateLeaveInput = z.infer<typeof UpdateLeaveSchema>;
export type LeaveReviewInput = z.infer<typeof LeaveReviewSchema>;
export type LeaveQueryInput = z.infer<typeof LeaveQuerySchema>;
export type CreatePickupAuthInput = z.infer<typeof CreatePickupAuthSchema>;
export type UpdatePickupAuthInput = z.infer<typeof UpdatePickupAuthSchema>;
export type PickupAuthQueryInput = z.infer<typeof PickupAuthQuerySchema>;
export type CreateSurveyInput = z.infer<typeof CreateSurveySchema>;
export type UpdateSurveyInput = z.infer<typeof UpdateSurveySchema>;
export type SubmitSurveyInput = z.infer<typeof SubmitSurveySchema>;
export type SurveyQueryInput = z.infer<typeof SurveyQuerySchema>;
