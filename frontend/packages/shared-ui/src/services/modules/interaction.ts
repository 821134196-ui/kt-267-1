import { api } from '../api';
import type {
  AlbumMedia,
  Announcement,
  ApiResponse,
  AuthorizedPerson,
  LeaveRequest,
  MediaVisibility,
  PageParams,
  PaginatedData,
  PickupAuth,
  Survey,
  SurveyResponseData,
} from '../../types';

const BASE_PATH = '/interaction';

export const interactionApi = {
  uploadAlbumMedia: async (data: {
    type: 'image' | 'video';
    url: string;
    thumbnail?: string;
    classId: string;
    tag?: string;
    description?: string;
    visibility: MediaVisibility;
  }): Promise<ApiResponse<AlbumMedia>> => {
    return api.post<AlbumMedia>(`${BASE_PATH}/album`, data);
  },

  batchUploadAlbumMedia: async (
    data: Array<{
      type: 'image' | 'video';
      url: string;
      thumbnail?: string;
      classId: string;
      tag?: string;
      description?: string;
      visibility: MediaVisibility;
    }>
  ): Promise<ApiResponse<AlbumMedia[]>> => {
    return api.post<AlbumMedia[]>(`${BASE_PATH}/album/batch`, { items: data });
  },

  getAlbumMedia: async (
    params?: PageParams & {
      classId?: string;
      type?: 'image' | 'video';
      tag?: string;
      startDate?: string;
      endDate?: string;
    }
  ): Promise<ApiResponse<PaginatedData<AlbumMedia>>> => {
    return api.get<PaginatedData<AlbumMedia>>(`${BASE_PATH}/album`, { params });
  },

  deleteAlbumMedia: async (
    id: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(`${BASE_PATH}/album/${id}`);
  },

  updateMediaVisibility: async (
    id: string,
    visibility: MediaVisibility
  ): Promise<ApiResponse<AlbumMedia>> => {
    return api.put<AlbumMedia>(
      `${BASE_PATH}/album/${id}/visibility`,
      visibility
    );
  },

  getAnnouncements: async (
    params?: PageParams & {
      scope?: 'kindergarten' | 'class' | 'specific';
      classId?: string;
      isRead?: boolean;
    }
  ): Promise<ApiResponse<PaginatedData<Announcement>>> => {
    return api.get<PaginatedData<Announcement>>(`${BASE_PATH}/announcements`, { params });
  },

  createAnnouncement: async (data: {
    title: string;
    content: string;
    scope: 'kindergarten' | 'class' | 'specific';
    targetClassIds: string[];
    targetParentIds?: string[];
  }): Promise<ApiResponse<Announcement>> => {
    return api.post<Announcement>(`${BASE_PATH}/announcements`, data);
  },

  updateAnnouncement: async (
    id: string,
    data: Partial<{
      title: string;
      content: string;
      scope: 'kindergarten' | 'class' | 'specific';
      targetClassIds: string[];
      targetParentIds: string[];
    }>
  ): Promise<ApiResponse<Announcement>> => {
    return api.put<Announcement>(`${BASE_PATH}/announcements/${id}`, data);
  },

  markAnnouncementRead: async (
    id: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.post<{ success: boolean }>(
      `${BASE_PATH}/announcements/${id}/read`
    );
  },

  getLeaveRequests: async (
    params?: PageParams & {
      childId?: string;
      status?: 'pending' | 'approved' | 'rejected';
      startDate?: string;
      endDate?: string;
    }
  ): Promise<ApiResponse<PaginatedData<LeaveRequest>>> => {
    return api.get<PaginatedData<LeaveRequest>>(`${BASE_PATH}/leaves`, { params });
  },

  createLeaveRequest: async (data: {
    childId: string;
    startDate: string;
    endDate: string;
    reason: string;
  }): Promise<ApiResponse<LeaveRequest>> => {
    return api.post<LeaveRequest>(`${BASE_PATH}/leaves`, data);
  },

  approveLeaveRequest: async (
    id: string,
    data: {
      status: 'approved' | 'rejected';
      reviewNote?: string;
    }
  ): Promise<ApiResponse<LeaveRequest>> => {
    return api.put<LeaveRequest>(`${BASE_PATH}/leaves/${id}/approve`, data);
  },

  createPickupAuth: async (data: {
    childId: string;
    authorizedPerson: AuthorizedPerson;
    validFrom: string;
    validTo?: string;
  }): Promise<ApiResponse<PickupAuth>> => {
    return api.post<PickupAuth>(`${BASE_PATH}/pickup-auth`, data);
  },

  getPickupAuths: async (
    params?: { childId?: string }
  ): Promise<ApiResponse<PickupAuth[]>> => {
    return api.get<PickupAuth[]>(`${BASE_PATH}/pickup-auth`, { params });
  },

  deletePickupAuth: async (
    id: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(`${BASE_PATH}/pickup-auth/${id}`);
  },

  getSurveys: async (
    params?: PageParams & {
      published?: boolean;
      classId?: string;
      submitted?: boolean;
    }
  ): Promise<ApiResponse<PaginatedData<Survey>>> => {
    return api.get<PaginatedData<Survey>>(`${BASE_PATH}/surveys`, { params });
  },

  submitSurvey: async (
    surveyId: string,
    answers: SurveyResponseData[]
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.post<{ success: boolean }>(
      `${BASE_PATH}/surveys/${surveyId}/submit`,
      { answers }
    );
  },
};

export default interactionApi;
