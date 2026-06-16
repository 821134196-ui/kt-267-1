import { api } from '../api';
import type {
  ApiResponse,
  AttendanceTrendPoint,
  CareCompletenessStat,
  ClassComparisonStat,
  DashboardOverview,
  HealthIncidentStat,
  NotificationLog,
  PageParams,
  PaginatedData,
} from '../../types';

const BASE_PATH = '/stats';

export const statsApi = {
  getDashboardOverview: async (): Promise<ApiResponse<DashboardOverview>> => {
    return api.get<DashboardOverview>(`${BASE_PATH}/dashboard/overview`);
  },

  getAttendanceTrend: async (params?: {
    days?: number;
    classId?: string;
  }): Promise<ApiResponse<AttendanceTrendPoint[]>> => {
    return api.get<AttendanceTrendPoint[]>(
      `${BASE_PATH}/dashboard/attendance-trend`,
      { params }
    );
  },

  getHealthIncidents: async (params?: {
    startDate?: string;
    endDate?: string;
    classId?: string;
  }): Promise<ApiResponse<HealthIncidentStat[]>> => {
    return api.get<HealthIncidentStat[]>(
      `${BASE_PATH}/dashboard/health-incidents`,
      { params }
    );
  },

  getCareCompleteness: async (params?: {
    date?: string;
  }): Promise<ApiResponse<CareCompletenessStat[]>> => {
    return api.get<CareCompletenessStat[]>(
      `${BASE_PATH}/dashboard/care-completeness`,
      { params }
    );
  },

  getClassComparison: async (params?: {
    startDate?: string;
    endDate?: string;
  }): Promise<ApiResponse<ClassComparisonStat[]>> => {
    return api.get<ClassComparisonStat[]>(
      `${BASE_PATH}/dashboard/class-comparison`,
      { params }
    );
  },

  getMonthlyReport: async (params?: {
    month?: string;
    classId?: string;
    format?: 'json' | 'csv';
  }): Promise<ApiResponse<Record<string, unknown>>> => {
    return api.get<Record<string, unknown>>(`${BASE_PATH}/reports/monthly`, { params });
  },

  getWeeklyReport: async (params?: {
    week?: string;
    classId?: string;
    format?: 'json' | 'csv';
  }): Promise<ApiResponse<Record<string, unknown>>> => {
    return api.get<Record<string, unknown>>(`${BASE_PATH}/reports/weekly`, { params });
  },

  triggerDailyPush: async (params?: {
    classId?: string;
    date?: string;
  }): Promise<ApiResponse<{ success: boolean; sentCount: number }>> => {
    return api.post<{ success: boolean; sentCount: number }>(
      `${BASE_PATH}/notifications/daily-push`,
      params
    );
  },

  triggerAlert: async (data: {
    type: string;
    title: string;
    content?: string;
    targetParentIds?: string[];
    channel?: ('in_app' | 'sms' | 'push')[];
  }): Promise<ApiResponse<{ success: boolean; sentCount: number }>> => {
    return api.post<{ success: boolean; sentCount: number }>(
      `${BASE_PATH}/notifications/alert`,
      data
    );
  },

  getNotificationLogs: async (
    params?: PageParams & {
      type?: 'daily_report' | 'alert' | 'announcement' | 'reminder';
      targetUserId?: string;
      startDate?: string;
      endDate?: string;
    }
  ): Promise<ApiResponse<PaginatedData<NotificationLog>>> => {
    return api.get<PaginatedData<NotificationLog>>(
      `${BASE_PATH}/notifications/logs`,
      { params }
    );
  },
};

export default statsApi;
