import { api } from '../api';
import type {
  ApiResponse,
  GrowthRecord,
  HealthCheck,
  HealthCheckDetails,
  HealthIncident,
  HealthReminder,
  MedicationOrder,
  MedicationReceipt,
  PageParams,
  PaginatedData,
} from '../../types';

const BASE_PATH = '/health';

export const healthApi = {
  batchMorningCheck: async (
    data: Array<{
      childId: string;
      temperature: number;
      details: HealthCheckDetails;
      abnormalFlag: boolean;
      abnormalItems?: string[];
      recommendation?: string;
    }>
  ): Promise<ApiResponse<{ success: boolean; createdCount: number }>> => {
    return api.post<{ success: boolean; createdCount: number }>(
      `${BASE_PATH}/morning-check/batch`,
      { checks: data }
    );
  },

  batchNoonCheck: async (
    data: Array<{
      childId: string;
      temperature: number;
      details: HealthCheckDetails;
      abnormalFlag: boolean;
      abnormalItems?: string[];
      recommendation?: string;
    }>
  ): Promise<ApiResponse<{ success: boolean; createdCount: number }>> => {
    return api.post<{ success: boolean; createdCount: number }>(
      `${BASE_PATH}/noon-check/batch`,
      { checks: data }
    );
  },

  getHealthChecks: async (
    params?: PageParams & {
      childId?: string;
      classId?: string;
      checkType?: 'morning' | 'noon';
      startDate?: string;
      endDate?: string;
      abnormalOnly?: boolean;
    }
  ): Promise<ApiResponse<PaginatedData<HealthCheck>>> => {
    return api.get<PaginatedData<HealthCheck>>(`${BASE_PATH}/checks`, { params });
  },

  getReminders: async (
    params?: {
      childId?: string;
      type?: 'allergy' | 'medication' | 'schedule';
      date?: string;
      acknowledged?: boolean;
    }
  ): Promise<ApiResponse<HealthReminder[]>> => {
    return api.get<HealthReminder[]>(`${BASE_PATH}/reminders`, { params });
  },

  acknowledgeReminder: async (
    id: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.post<{ success: boolean }>(`${BASE_PATH}/reminders/${id}/ack`);
  },

  getMedicationOrders: async (
    params?: PageParams & {
      childId?: string;
      status?: 'pending' | 'executed' | 'cancelled';
      startDate?: string;
      endDate?: string;
    }
  ): Promise<ApiResponse<PaginatedData<MedicationOrder>>> => {
    return api.get<PaginatedData<MedicationOrder>>(`${BASE_PATH}/medication-orders`, { params });
  },

  executeMedicationOrder: async (
    id: string,
    data: MedicationReceipt
  ): Promise<ApiResponse<MedicationOrder>> => {
    return api.post<MedicationOrder>(
      `${BASE_PATH}/medication-orders/${id}/execute`,
      data
    );
  },

  createIncident: async (data: {
    childId: string;
    type: 'allergy' | 'fever' | 'injury' | 'other';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    handlingMeasures: string;
    notifiedParents?: boolean;
  }): Promise<ApiResponse<HealthIncident>> => {
    return api.post<HealthIncident>(`${BASE_PATH}/incidents`, data);
  },

  getIncidents: async (
    params?: PageParams & {
      childId?: string;
      classId?: string;
      type?: 'allergy' | 'fever' | 'injury' | 'other';
      severity?: 'low' | 'medium' | 'high' | 'critical';
      status?: 'open' | 'resolved';
    }
  ): Promise<ApiResponse<PaginatedData<HealthIncident>>> => {
    return api.get<PaginatedData<HealthIncident>>(`${BASE_PATH}/incidents`, { params });
  },

  resolveIncident: async (
    id: string,
    data: { handlingMeasures?: string }
  ): Promise<ApiResponse<HealthIncident>> => {
    return api.post<HealthIncident>(`${BASE_PATH}/incidents/${id}/resolve`, data);
  },

  addGrowthRecord: async (
    childId: string,
    data: {
      measuredAt?: string;
      heightCm: number;
      weightKg: number;
      headCm?: number;
    }
  ): Promise<ApiResponse<GrowthRecord>> => {
    return api.post<GrowthRecord>(`${BASE_PATH}/growth/${childId}`, data);
  },

  getGrowthCurve: async (
    childId: string
  ): Promise<ApiResponse<GrowthRecord[]>> => {
    return api.get<GrowthRecord[]>(`${BASE_PATH}/growth/${childId}/curve`);
  },
};

export default healthApi;
