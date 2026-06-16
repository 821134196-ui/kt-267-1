import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Permission, Role, User } from '../types';
import { api } from '../services/api';
import { authApi } from '../services/modules/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  permissions: Permission[];
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (username: string, password: string, role: Role) => Promise<void>;
  logout: () => Promise<void>;
  fetchCurrentUser: () => Promise<void>;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  hasRole: (...roles: Role[]) => boolean;
  hasPermission: (resource: string, action?: string) => boolean;
  hasAnyPermission: (permissions: Array<{ resource: string; action?: string }>) => boolean;
  clearError: () => void;
}

export type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  user: null,
  token: null,
  permissions: [],
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      login: async (username: string, password: string, role: Role) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.login({ username, password, role });
          const { token, user } = response.data;
          api.setToken(token);
          set({
            token,
            user,
            permissions: user.permissions || [],
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '登录失败',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await authApi.logout().catch(() => {});
        } finally {
          api.clearToken();
          set({
            ...initialState,
          });
        }
      },

      fetchCurrentUser: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.getCurrentUser();
          const user = response.data;
          set({
            user,
            permissions: user.permissions || [],
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '获取用户信息失败',
            isLoading: false,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      setUser: (user: User | null) => {
        set({
          user,
          permissions: user?.permissions || [],
          isAuthenticated: !!user,
        });
      },

      setToken: (token: string | null) => {
        set({ token });
        if (token) {
          api.setToken(token);
        } else {
          api.clearToken();
        }
      },

      hasRole: (...roles: Role[]) => {
        const { user } = get();
        if (!user) return false;
        return roles.includes(user.role);
      },

      hasPermission: (resource: string, action?: string) => {
        const { permissions } = get();
        if (!permissions || permissions.length === 0) return false;
        return permissions.some((p) => {
          if (p.resource !== resource) return false;
          if (action && p.action !== action && p.action !== '*') return false;
          return true;
        });
      },

      hasAnyPermission: (reqs) => {
        return reqs.some((req) => get().hasPermission(req.resource, req.action));
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'childcare_auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        permissions: state.permissions,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          api.setToken(state.token);
        }
      },
    }
  )
);

export default useAuthStore;
