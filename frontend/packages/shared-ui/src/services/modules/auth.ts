import { api } from '../api';
import type {
  ApiResponse,
  AuditLog,
  BindChildRequest,
  LoginRequest,
  LoginResponse,
  PageParams,
  PaginatedData,
  Permission,
  Role,
  User,
} from '../../types';

const BASE_PATH = '/auth';

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    return api.post<LoginResponse>(`${BASE_PATH}/login`, data);
  },

  logout: async (): Promise<ApiResponse<null>> => {
    return api.post<null>(`${BASE_PATH}/logout`);
  },

  refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
    return api.post<{ token: string }>(`${BASE_PATH}/refresh`);
  },

  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return api.get<User>(`${BASE_PATH}/me`);
  },

  bindChild: async (data: BindChildRequest): Promise<ApiResponse<{ success: boolean }>> => {
    return api.post<{ success: boolean }>(`${BASE_PATH}/parent/bind-child`, data);
  },

  getRoles: async (): Promise<ApiResponse<Array<{ id: string; name: Role; description?: string; permissions: Permission[] }>>> => {
    return api.get<Array<{ id: string; name: Role; description?: string; permissions: Permission[] }>>(`${BASE_PATH}/roles`);
  },

  updateRolePermissions: async (
    roleId: string,
    permissions: string[]
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.put<{ success: boolean }>(`${BASE_PATH}/roles/${roleId}/permissions`, {
      permissions,
    });
  },

  getAuditLogs: async (
    params?: PageParams & { userId?: string; action?: string; resource?: string }
  ): Promise<ApiResponse<PaginatedData<AuditLog>>> => {
    return api.get<PaginatedData<AuditLog>>(`${BASE_PATH}/audit-logs`, { params });
  },
};

export default authApi;
