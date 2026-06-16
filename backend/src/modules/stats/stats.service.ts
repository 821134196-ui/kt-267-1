import { Request } from 'express';
import {
  DashboardKpi, AttendanceTrendPoint, ClassAttendanceRank, CareRecordStats,
  HealthRiskItem, NotificationItem, ExportTask, DailyPushJobResult,
  DashboardQueryInput, StatisticsQueryInput, NotificationQueryInput,
  PushNotificationInput, ExportReportInput,
} from './stats.dto';
import { BadRequestError, ForbiddenError, NotFoundError } from '../../common/errors';
import { Role, DataScope } from '../../common/types';
import {
  getDashboardKpi, getAttendanceTrend, getClassAttendanceRank,
  getCareRecordStats, getHealthRiskList, getNotificationList,
  getNotificationById, createPushNotification as createPushNotif,
  createExportTask as createExpTask, getExportTaskById,
  getExportTaskList, executeDailyPushJob,
} from './stats.repo';

const validateDateRange = (start: string, end: string) => {
  const s = new Date(start), e = new Date(end);
  if (isNaN(s.getTime()) || isNaN(e.getTime())) throw new BadRequestError('日期格式错误');
  if (s > e) throw new BadRequestError('开始日期不能晚于结束日期');
  if ((e.getTime() - s.getTime()) / 86400000 > 365) throw new BadRequestError('查询范围不能超过365天');
};

export async function fetchDashboardKpi(req: Request, query: DashboardQueryInput): Promise<DashboardKpi> {
  const scope = req.dataScope as DataScope;
  const user = req.user!;
  if (query.classId && scope.classIds?.length && !scope.classIds.includes(query.classId)) {
    throw new ForbiddenError('无权查看该班级数据');
  }
  if (user.role === Role.PARENT) {
    throw new ForbiddenError('家长角色无看板权限');
  }
  return getDashboardKpi(query, scope);
}

export async function fetchAttendanceTrend(req: Request, query: StatisticsQueryInput): Promise<AttendanceTrendPoint[]> {
  validateDateRange(query.startDate, query.endDate);
  const scope = req.dataScope as DataScope;
  if (query.classId && scope.classIds?.length && !scope.classIds.includes(query.classId)) {
    throw new ForbiddenError('无权查看该班级数据');
  }
  return getAttendanceTrend(query.startDate, query.endDate, scope);
}

export async function fetchClassAttendanceRank(req: Request, date: string): Promise<ClassAttendanceRank[]> {
  if (!date) throw new BadRequestError('请指定日期');
  const d = new Date(date);
  if (isNaN(d.getTime())) throw new BadRequestError('日期格式错误');
  return getClassAttendanceRank(date, req.dataScope as DataScope);
}

export async function fetchCareRecordStats(req: Request, query: StatisticsQueryInput): Promise<CareRecordStats> {
  validateDateRange(query.startDate, query.endDate);
  const scope = req.dataScope as DataScope;
  if (query.classId && scope.classIds?.length && !scope.classIds.includes(query.classId)) {
    throw new ForbiddenError('无权查看该班级数据');
  }
  return getCareRecordStats(query.startDate, query.endDate, scope);
}

export async function fetchHealthRiskList(req: Request): Promise<HealthRiskItem[]> {
  const scope = req.dataScope as DataScope;
  let list = await getHealthRiskList(scope);
  if (req.user?.role === Role.TEACHER && scope.classIds?.length) {
    // Mock下仅保留包含class名的筛选逻辑
  }
  if (req.user?.role === Role.PARENT && scope.childIds?.length) {
    list = list.filter((r) => scope.childIds.includes(r.childId));
  }
  return list;
}

export async function fetchNotificationList(
  req: Request, query: NotificationQueryInput
) {
  return getNotificationList(query, req.dataScope as DataScope);
}

export async function fetchNotificationDetail(req: Request, id: string): Promise<NotificationItem> {
  const item = await getNotificationById(id);
  if (!item) throw new NotFoundError('通知不存在');
  return item;
}

export async function sendPushNotification(
  req: Request, input: PushNotificationInput
): Promise<NotificationItem> {
  const user = req.user!;
  if (user.role === Role.PARENT) {
    throw new ForbiddenError('家长无推送权限');
  }
  if (!input.targetUserIds?.length && !input.targetRoles?.length && !input.targetClassIds?.length) {
    throw new BadRequestError('请指定推送目标');
  }
  return createPushNotif(input, user.userId, user.userName);
}

export async function requestExportReport(
  req: Request, input: ExportReportInput
): Promise<ExportTask> {
  validateDateRange(input.startDate, input.endDate);
  const user = req.user!;
  if (user.role === Role.PARENT && !input.childIds?.length) {
    throw new BadRequestError('家长导出需指定孩子');
  }
  return createExpTask(input, user.userId);
}

export async function fetchExportTaskDetail(req: Request, id: string): Promise<ExportTask> {
  const user = req.user!;
  const task = await getExportTaskById(id);
  if (!task) throw new NotFoundError('导出任务不存在');
  if (task.createdBy !== user.userId && user.role !== Role.PRINCIPAL) {
    throw new ForbiddenError('无权查看他人导出任务');
  }
  return task;
}

export async function fetchMyExportTasks(req: Request): Promise<ExportTask[]> {
  return getExportTaskList(req.user!.userId);
}

export async function triggerDailyPush(req: Request, date?: string): Promise<DailyPushJobResult> {
  if (req.user?.role !== Role.PRINCIPAL) {
    throw new ForbiddenError('仅园长可手动触发推送');
  }
  const d = date || new Date().toISOString().split('T')[0];
  return executeDailyPushJob(d);
}
