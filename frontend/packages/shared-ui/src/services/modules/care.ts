import { api } from '../api';
import type {
  ApiResponse,
  CareRecord,
  CareSchema,
  ChildDailyTimeline,
  DailySummary,
  PageParams,
  PaginatedData,
  RecordPayload,
} from '../../types';

const BASE_PATH = '/care';

export const careApi = {
  getSchemas: async (): Promise<ApiResponse<CareSchema[]>> => {
    return api.get<CareSchema[]>(`${BASE_PATH}/schemas`);
  },

  createSchema: async (
    data: Omit<CareSchema, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<CareSchema>> => {
    return api.post<CareSchema>(`${BASE_PATH}/schemas`, data);
  },

  updateSchema: async (
    id: string,
    data: Partial<Omit<CareSchema, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<ApiResponse<CareSchema>> => {
    return api.put<CareSchema>(`${BASE_PATH}/schemas/${id}`, data);
  },

  getRecords: async (
    params?: PageParams & {
      classId?: string;
      childId?: string;
      recordType?: string;
      startDate?: string;
      endDate?: string;
      teacherId?: string;
    }
  ): Promise<ApiResponse<PaginatedData<CareRecord>>> => {
    return api.get<PaginatedData<CareRecord>>(`${BASE_PATH}/records`, { params });
  },

  createRecord: async (data: {
    childId: string;
    classId: string;
    recordType: string;
    recordedAt?: string;
    payload: RecordPayload;
    note?: string;
    attachments?: string[];
  }): Promise<ApiResponse<CareRecord>> => {
    return api.post<CareRecord>(`${BASE_PATH}/records`, data);
  },

  batchCreateRecords: async (data: {
    childIds: string[];
    classId: string;
    recordType: string;
    recordedAt?: string;
    payload: RecordPayload;
    note?: string;
  }): Promise<ApiResponse<{ success: boolean; createdCount: number }>> => {
    return api.post<{ success: boolean; createdCount: number }>(
      `${BASE_PATH}/records/batch`,
      data
    );
  },

  updateRecord: async (
    id: string,
    data: Partial<{
      payload: RecordPayload;
      note: string;
      attachments: string[];
    }>
  ): Promise<ApiResponse<CareRecord>> => {
    return api.put<CareRecord>(`${BASE_PATH}/records/${id}`, data);
  },

  deleteRecord: async (id: string): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(`${BASE_PATH}/records/${id}`);
  },

  getDailySummary: async (
    classId: string,
    date: string
  ): Promise<ApiResponse<DailySummary>> => {
    return api.get<DailySummary>(`${BASE_PATH}/daily-summary/${classId}/${date}`);
  },

  getChildDaily: async (
    childId: string,
    date: string
  ): Promise<ApiResponse<ChildDailyTimeline>> => {
    return api.get<ChildDailyTimeline>(`${BASE_PATH}/child-daily/${childId}/${date}`);
  },
};

export default careApi;
