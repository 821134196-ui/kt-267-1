import { z } from 'zod';

export enum NotificationChannel {
  SMS = 'SMS',
  IN_APP = 'IN_APP',
  EMAIL = 'EMAIL',
  WECHAT = 'WECHAT',
}

export enum NotificationType {
  DAILY_REPORT = 'DAILY_REPORT',
  CARE_RECORD = 'CARE_RECORD',
  HEALTH_ALERT = 'HEALTH_ALERT',
  NOTICE = 'NOTICE',
  LEAVE_REMINDER = 'LEAVE_REMINDER',
  PICKUP_AUTH = 'PICKUP_AUTH',
  SURVEY = 'SURVEY',
  SYSTEM = 'SYSTEM',
}

export enum NotificationStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
  READ = 'READ',
}

export enum ExportFormat {
  EXCEL = 'EXCEL',
  CSV = 'CSV',
  PDF = 'PDF',
}

export enum ReportPeriod {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  CUSTOM = 'CUSTOM',
}

export const DashboardQuerySchema = z.object({
  classId: z.string().optional(),
  date: z.string().optional(),
});

export const StatisticsQuerySchema = z.object({
  startDate: z.string().min(1, '开始日期不能为空'),
  endDate: z.string().min(1, '结束日期不能为空'),
  classId: z.string().optional(),
  period: z.nativeEnum(ReportPeriod).default(ReportPeriod.MONTHLY),
});

export const NotificationQuerySchema = z.object({
  type: z.nativeEnum(NotificationType).optional(),
  status: z.nativeEnum(NotificationStatus).optional(),
  targetRole: z.enum(['PRINCIPAL', 'TEACHER', 'PARENT']).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const PushNotificationSchema = z.object({
  type: z.nativeEnum(NotificationType, { required_error: '请选择通知类型' }),
  title: z.string().min(1, '标题不能为空').max(100, '标题不能超过100字'),
  content: z.string().min(1, '内容不能为空').max(5000, '内容不能超过5000字'),
  channels: z.array(z.nativeEnum(NotificationChannel)).min(1, '请至少选择一个推送渠道'),
  targetUserIds: z.array(z.string()).optional(),
  targetRoles: z.array(z.enum(['PRINCIPAL', 'TEACHER', 'PARENT'])).optional(),
  targetClassIds: z.array(z.string()).optional(),
  scheduledAt: z.string().optional(),
});

export const ExportReportSchema = z.object({
  reportType: z.enum(['ATTENDANCE', 'CARE', 'HEALTH', 'GROWTH', 'INCIDENT', 'ALL'], {
    required_error: '请选择报表类型',
  }),
  format: z.nativeEnum(ExportFormat).default(ExportFormat.EXCEL),
  startDate: z.string().min(1, '开始日期不能为空'),
  endDate: z.string().min(1, '结束日期不能为空'),
  classIds: z.array(z.string()).optional(),
  childIds: z.array(z.string()).optional(),
});

export const NotificationIdSchema = z.object({
  id: z.string().min(1, '通知ID不能为空'),
});

export interface DashboardKpi {
  totalChildren: number;
  presentToday: number;
  absentToday: number;
  onLeaveToday: number;
  attendanceRate: number;
  careRecordsToday: number;
  abnormalHealthToday: number;
  pendingApprovals: number;
  unreadNotices: number;
}

export interface AttendanceTrendPoint {
  date: string;
  presentCount: number;
  absentCount: number;
  onLeaveCount: number;
  attendanceRate: number;
}

export interface ClassAttendanceRank {
  classId: string;
  className: string;
  totalChildren: number;
  presentCount: number;
  attendanceRate: number;
  rank: number;
}

export interface CareRecordStats {
  totalRecords: number;
  mealRecords: number;
  napRecords: number;
  toiletRecords: number;
  waterRecords: number;
  emotionRecords: number;
  temperatureRecords: number;
  abnormalTemperature: number;
  avgMealRating: number;
  avgNapDuration: number;
  avgWaterIntake: number;
}

export interface HealthRiskItem {
  childId: string;
  childName: string;
  className: string;
  riskType: 'FEVER' | 'CHRONIC' | 'ALLERGY' | 'MEDICATION' | 'INJURY';
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  description: string;
  lastOccurrence: string;
}

export interface NotificationItem {
  id: string;
  type: NotificationType;
  channel: NotificationChannel;
  title: string;
  content: string;
  targetUserIds: string[];
  targetRoles: string[];
  targetClassIds: string[];
  status: NotificationStatus;
  sentCount: number;
  readCount: number;
  failureCount: number;
  scheduledAt?: string;
  sentAt?: string;
  createdBy: string;
  createdByName?: string;
  createdAt: string;
}

export interface ExportTask {
  id: string;
  reportType: string;
  format: ExportFormat;
  dateRange: { start: string; end: string };
  status: 'PROCESSING' | 'COMPLETED' | 'FAILED';
  downloadUrl?: string;
  fileName?: string;
  fileSize?: number;
  createdBy: string;
  createdAt: string;
  completedAt?: string;
}

export interface DailyPushJobResult {
  date: string;
  totalNotifications: number;
  successCount: number;
  failureCount: number;
  notifications: Array<{
    userId: string;
    userName: string;
    type: NotificationType;
    channel: NotificationChannel;
    status: NotificationStatus;
    errorMessage?: string;
  }>;
  summary: {
    dailyReports: number;
    careAlerts: number;
    healthAlerts: number;
    others: number;
  };
}

export type DashboardQueryInput = z.infer<typeof DashboardQuerySchema>;
export type StatisticsQueryInput = z.infer<typeof StatisticsQuerySchema>;
export type NotificationQueryInput = z.infer<typeof NotificationQuerySchema>;
export type PushNotificationInput = z.infer<typeof PushNotificationSchema>;
export type ExportReportInput = z.infer<typeof ExportReportSchema>;

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  [NotificationType.DAILY_REPORT]: '每日报告',
  [NotificationType.CARE_RECORD]: '照护记录',
  [NotificationType.HEALTH_ALERT]: '健康预警',
  [NotificationType.NOTICE]: '公告通知',
  [NotificationType.LEAVE_REMINDER]: '请假提醒',
  [NotificationType.PICKUP_AUTH]: '接送授权',
  [NotificationType.SURVEY]: '问卷调研',
  [NotificationType.SYSTEM]: '系统消息',
};

export const NOTIFICATION_CHANNEL_LABELS: Record<NotificationChannel, string> = {
  [NotificationChannel.SMS]: '短信',
  [NotificationChannel.IN_APP]: '站内信',
  [NotificationChannel.EMAIL]: '邮件',
  [NotificationChannel.WECHAT]: '微信',
};

export const NOTIFICATION_STATUS_LABELS: Record<NotificationStatus, string> = {
  [NotificationStatus.PENDING]: '待发送',
  [NotificationStatus.SENT]: '已发送',
  [NotificationStatus.FAILED]: '发送失败',
  [NotificationStatus.READ]: '已读',
};

export const EXPORT_FORMAT_LABELS: Record<ExportFormat, string> = {
  [ExportFormat.EXCEL]: 'Excel',
  [ExportFormat.CSV]: 'CSV',
  [ExportFormat.PDF]: 'PDF',
};

export const REPORT_PERIOD_LABELS: Record<ReportPeriod, string> = {
  [ReportPeriod.DAILY]: '日报',
  [ReportPeriod.WEEKLY]: '周报',
  [ReportPeriod.MONTHLY]: '月报',
  [ReportPeriod.CUSTOM]: '自定义',
};
