import { generateId } from '../../common/utils/crypto';
import { PaginatedData, DataScope } from '../../common/types';
import {
  DashboardKpi, AttendanceTrendPoint, ClassAttendanceRank, CareRecordStats,
  HealthRiskItem, NotificationItem, ExportTask, DailyPushJobResult,
  NotificationType, NotificationChannel, NotificationStatus, ExportFormat,
  DashboardQueryInput, StatisticsQueryInput, NotificationQueryInput,
  PushNotificationInput, ExportReportInput,
} from './stats.dto';

const TODAY = new Date().toISOString().split('T')[0];
const CLASS_NAME_MAP: Record<string, string> = {
  'class-001': '小太阳班', 'class-002': '小月亮班', 'class-003': '小星星班',
};
const CLASS_CHILD_COUNT: Record<string, number> = {
  'class-001': 20, 'class-002': 22, 'class-003': 18,
};
const PARENT_NAME_MAP: Record<string, string> = {
  'parent-001': '张爸爸', 'parent-002': '王妈妈',
  'parent-003': '李妈妈', 'parent-004': '赵爸爸',
  'parent-005': '孙妈妈', 'parent-006': '周爸爸',
};

export async function getDashboardKpi(query: DashboardQueryInput, scope: DataScope): Promise<DashboardKpi> {
  console.log('[StatsRepo] 获取看板KPI:', JSON.stringify(query));
  const totalChildren = query.classId ? CLASS_CHILD_COUNT[query.classId] || 0 : 60;
  const presentToday = Math.floor(totalChildren * 0.88);
  const onLeaveToday = Math.floor(totalChildren * 0.07);
  const absentToday = totalChildren - presentToday - onLeaveToday;
  return {
    totalChildren,
    presentToday,
    absentToday,
    onLeaveToday,
    attendanceRate: +(presentToday / totalChildren * 100).toFixed(1),
    careRecordsToday: 156,
    abnormalHealthToday: 3,
    pendingApprovals: 5,
    unreadNotices: 8,
  };
}

export async function getAttendanceTrend(startDate: string, endDate: string, scope: DataScope): Promise<AttendanceTrendPoint[]> {
  console.log('[StatsRepo] 获取出勤率趋势:', startDate, endDate);
  const start = new Date(startDate);
  const end = new Date(endDate);
  const result: AttendanceTrendPoint[] = [];
  const dayMs = 86400000;
  const totalDays = Math.floor((end.getTime() - start.getTime()) / dayMs) + 1;
  const classTotal = Object.values(CLASS_CHILD_COUNT).reduce((a, b) => a + b, 0);
  for (let i = 0; i < Math.min(totalDays, 31); i++) {
    const date = new Date(start.getTime() + i * dayMs).toISOString().split('T')[0];
    const rate = 85 + Math.random() * 12;
    const present = Math.floor(classTotal * rate / 100);
    const onLeave = Math.floor(classTotal * 0.05);
    result.push({
      date,
      presentCount: present,
      absentCount: classTotal - present - onLeave,
      onLeaveCount: onLeave,
      attendanceRate: +rate.toFixed(1),
    });
  }
  return result;
}

export async function getClassAttendanceRank(date: string, scope: DataScope): Promise<ClassAttendanceRank[]> {
  console.log('[StatsRepo] 获取班级出勤排名:', date);
  const list: ClassAttendanceRank[] = Object.keys(CLASS_NAME_MAP).map((classId) => {
    const total = CLASS_CHILD_COUNT[classId];
    const rate = 80 + Math.random() * 18;
    return {
      classId,
      className: CLASS_NAME_MAP[classId],
      totalChildren: total,
      presentCount: Math.floor(total * rate / 100),
      attendanceRate: +rate.toFixed(1),
      rank: 0,
    };
  });
  list.sort((a, b) => b.attendanceRate - a.attendanceRate);
  list.forEach((item, idx) => (item.rank = idx + 1));
  return list;
}

export async function getCareRecordStats(startDate: string, endDate: string, scope: DataScope): Promise<CareRecordStats> {
  console.log('[StatsRepo] 获取照护统计:', startDate, endDate);
  return {
    totalRecords: 2847,
    mealRecords: 568,
    napRecords: 423,
    toiletRecords: 612,
    waterRecords: 534,
    emotionRecords: 298,
    temperatureRecords: 412,
    abnormalTemperature: 12,
    avgMealRating: 4.3,
    avgNapDuration: 95,
    avgWaterIntake: 650,
  };
}

export async function getHealthRiskList(scope: DataScope): Promise<HealthRiskItem[]> {
  console.log('[StatsRepo] 获取健康预警列表');
  return [
    {
      childId: 'child-003', childName: '王小壮', className: '小月亮班',
      riskType: 'FEVER', severity: 'HIGH',
      description: '今日午检体温38.1°C，伴咳嗽，已通知家长就医',
      lastOccurrence: TODAY,
    },
    {
      childId: 'child-004', childName: '赵小萌', className: '小月亮班',
      riskType: 'ALLERGY', severity: 'MEDIUM',
      description: '鸡蛋过敏，需注意餐食安排，已更新过敏档案',
      lastOccurrence: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0],
    },
    {
      childId: 'child-005', childName: '孙小乐', className: '小星星班',
      riskType: 'INJURY', severity: 'LOW',
      description: '户外活动摔倒左膝擦伤，已消毒处理',
      lastOccurrence: new Date(Date.now() - 1 * 86400000).toISOString().split('T')[0],
    },
    {
      childId: 'child-003', childName: '王小壮', className: '小月亮班',
      riskType: 'MEDICATION', severity: 'MEDIUM',
      description: '正在服用小儿氨酚黄那敏颗粒，每日3次',
      lastOccurrence: TODAY,
    },
  ];
}

let mockNotifications: NotificationItem[] = [
  {
    id: 'notif-001', type: NotificationType.DAILY_REPORT, channel: NotificationChannel.WECHAT,
    title: '今日日报已生成', content: '您的孩子张小宝今日在园表现良好，点击查看详情。',
    targetUserIds: ['parent-001'], targetRoles: ['PARENT'], targetClassIds: [],
    status: NotificationStatus.READ, sentCount: 1, readCount: 1, failureCount: 0,
    sentAt: `${TODAY}T17:30:00.000Z`,
    createdBy: 'system', createdByName: '系统', createdAt: `${TODAY}T17:30:00.000Z`,
  },
  {
    id: 'notif-002', type: NotificationType.HEALTH_ALERT, channel: NotificationChannel.SMS,
    title: '健康预警通知', content: '王小壮今日体温异常38.1°C，请家长及时关注。',
    targetUserIds: ['parent-002'], targetRoles: ['PARENT'], targetClassIds: [],
    status: NotificationStatus.SENT, sentCount: 1, readCount: 0, failureCount: 0,
    sentAt: `${TODAY}T12:45:00.000Z`,
    createdBy: 'system', createdByName: '系统', createdAt: `${TODAY}T12:45:00.000Z`,
  },
  {
    id: 'notif-003', type: NotificationType.NOTICE, channel: NotificationChannel.IN_APP,
    title: '紧急通知：明日全园停课', content: '极端天气预警，明日全园停课一天。',
    targetUserIds: [], targetRoles: ['PARENT', 'TEACHER'], targetClassIds: [],
    status: NotificationStatus.SENT, sentCount: 128, readCount: 80, failureCount: 0,
    sentAt: new Date(Date.now() - 3600000).toISOString(),
    createdBy: 'teacher-001', createdByName: '王老师', createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'notif-004', type: NotificationType.CARE_RECORD, channel: NotificationChannel.WECHAT,
    title: '喂药完成通知', content: '您的孩子张小宝已按照医嘱服用维生素D滴剂。',
    targetUserIds: ['parent-001'], targetRoles: ['PARENT'], targetClassIds: [],
    status: NotificationStatus.SENT, sentCount: 1, readCount: 1, failureCount: 0,
    sentAt: `${TODAY}T09:15:00.000Z`,
    createdBy: 'teacher-001', createdByName: '王老师', createdAt: `${TODAY}T09:15:00.000Z`,
  },
];

let mockExportTasks: ExportTask[] = [];

export async function getNotificationList(
  query: NotificationQueryInput, scope: DataScope
): Promise<PaginatedData<NotificationItem>> {
  let records = [...mockNotifications];
  if (query.type) records = records.filter((r) => r.type === query.type);
  if (query.status) records = records.filter((r) => r.status === query.status);
  records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const total = records.length;
  const start = (query.page - 1) * query.pageSize;
  return { total, page: query.page, pageSize: query.pageSize, items: records.slice(start, start + query.pageSize) };
}

export async function getNotificationById(id: string): Promise<NotificationItem | null> {
  return mockNotifications.find((n) => n.id === id) || null;
}

export async function createPushNotification(
  input: PushNotificationInput, userId: string, userName: string
): Promise<NotificationItem> {
  const now = new Date().toISOString();
  const item: NotificationItem = {
    id: `notif-${generateId()}`,
    type: input.type,
    channel: input.channels[0],
    title: input.title,
    content: input.content,
    targetUserIds: input.targetUserIds || [],
    targetRoles: input.targetRoles || [],
    targetClassIds: input.targetClassIds || [],
    status: input.scheduledAt ? NotificationStatus.PENDING : NotificationStatus.SENT,
    sentCount: input.scheduledAt ? 0 : input.targetUserIds?.length || 10,
    readCount: 0,
    failureCount: 0,
    scheduledAt: input.scheduledAt,
    sentAt: input.scheduledAt ? undefined : now,
    createdBy: userId,
    createdByName: userName,
    createdAt: now,
  };
  mockNotifications.unshift(item);
  return item;
}

export async function createExportTask(
  input: ExportReportInput, userId: string
): Promise<ExportTask> {
  const now = new Date().toISOString();
  const extMap: Record<ExportFormat, string> = {
    [ExportFormat.EXCEL]: 'xlsx', [ExportFormat.CSV]: 'csv', [ExportFormat.PDF]: 'pdf',
  };
  const fileName = `${input.reportType}_${input.startDate}_${input.endDate}.${extMap[input.format]}`;
  const task: ExportTask = {
    id: `export-${generateId()}`,
    reportType: input.reportType,
    format: input.format,
    dateRange: { start: input.startDate, end: input.endDate },
    status: 'PROCESSING',
    createdBy: userId,
    createdAt: now,
  };
  setTimeout(() => {
    const idx = mockExportTasks.findIndex((t) => t.id === task.id);
    if (idx >= 0) {
      mockExportTasks[idx] = {
        ...mockExportTasks[idx],
        status: 'COMPLETED',
        downloadUrl: `https://example.com/exports/${task.id}/${fileName}`,
        fileName,
        fileSize: 1024 * 100 + Math.floor(Math.random() * 1024 * 500),
        completedAt: new Date().toISOString(),
      };
    }
  }, 1500);
  mockExportTasks.unshift(task);
  return task;
}

export async function getExportTaskById(id: string): Promise<ExportTask | null> {
  return mockExportTasks.find((t) => t.id === id) || null;
}

export async function getExportTaskList(userId: string): Promise<ExportTask[]> {
  return mockExportTasks.filter((t) => t.createdBy === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function executeDailyPushJob(date: string): Promise<DailyPushJobResult> {
  console.log(`[StatsRepo] 执行每日推送任务: ${date}`);
  const notifications: DailyPushJobResult['notifications'] = [];
  let dailyReports = 0, careAlerts = 0, healthAlerts = 0, others = 0;
  Object.keys(PARENT_NAME_MAP).forEach((parentId, idx) => {
    notifications.push({
      userId: parentId, userName: PARENT_NAME_MAP[parentId],
      type: NotificationType.DAILY_REPORT, channel: NotificationChannel.WECHAT,
      status: NotificationStatus.SENT,
    });
    dailyReports++;
  });
  notifications.push({
    userId: 'parent-002', userName: '王妈妈',
    type: NotificationType.HEALTH_ALERT, channel: NotificationChannel.SMS,
    status: NotificationStatus.SENT,
  });
  healthAlerts++;
  notifications.push({
    userId: 'parent-001', userName: '张爸爸',
    type: NotificationType.CARE_RECORD, channel: NotificationChannel.IN_APP,
    status: NotificationStatus.SENT,
  });
  careAlerts++;
  const successCount = notifications.filter((n) => n.status === NotificationStatus.SENT).length;
  console.log(`[StatsRepo] 每日推送完成: 成功${successCount}/${notifications.length}`);
  return {
    date,
    totalNotifications: notifications.length,
    successCount,
    failureCount: notifications.length - successCount,
    notifications,
    summary: { dailyReports, careAlerts, healthAlerts, others },
  };
}
