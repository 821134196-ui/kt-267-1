import { useCallback, useMemo } from 'react';
import type { Permission, Role } from '../types';
import { useAuthStore } from '../store/auth';

export interface UseAuthReturn {
  user: ReturnType<typeof useAuthStore.getState>['user'];
  token: ReturnType<typeof useAuthStore.getState>['token'];
  permissions: Permission[];
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string, role: Role) => Promise<void>;
  logout: () => Promise<void>;
  fetchCurrentUser: () => Promise<void>;
  hasRole: (...roles: Role[]) => boolean;
  hasPermission: (resource: string, action?: string) => boolean;
  hasAnyPermission: (perms: Array<{ resource: string; action?: string }>) => boolean;
  clearError: () => void;
}

export const useAuth = (): UseAuthReturn => {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const permissions = useAuthStore((state) => state.permissions);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);
  const storeHasRole = useAuthStore((state) => state.hasRole);
  const storeHasPermission = useAuthStore((state) => state.hasPermission);
  const storeHasAnyPermission = useAuthStore((state) => state.hasAnyPermission);
  const clearError = useAuthStore((state) => state.clearError);

  const hasRole = useCallback(
    (...roles: Role[]) => storeHasRole(...roles),
    [storeHasRole]
  );

  const hasPermission = useCallback(
    (resource: string, action?: string) => storeHasPermission(resource, action),
    [storeHasPermission]
  );

  const hasAnyPermission = useCallback(
    (perms: Array<{ resource: string; action?: string }>) =>
      storeHasAnyPermission(perms),
    [storeHasAnyPermission]
  );

  return useMemo(
    () => ({
      user,
      token,
      permissions,
      isAuthenticated,
      isLoading,
      error,
      login,
      logout,
      fetchCurrentUser,
      hasRole,
      hasPermission,
      hasAnyPermission,
      clearError,
    }),
    [
      user,
      token,
      permissions,
      isAuthenticated,
      isLoading,
      error,
      login,
      logout,
      fetchCurrentUser,
      hasRole,
      hasPermission,
      hasAnyPermission,
      clearError,
    ]
  );
};

export interface UsePermissionReturn {
  can: (resource: string, action?: string) => boolean;
  canAny: (perms: Array<{ resource: string; action?: string }>) => boolean;
  canAll: (perms: Array<{ resource: string; action?: string }>) => boolean;
  isRole: (...roles: Role[]) => boolean;
  isPrincipal: boolean;
  isTeacher: boolean;
  isParent: boolean;
}

export const usePermission = (): UsePermissionReturn => {
  const permissions = useAuthStore((state) => state.permissions);
  const user = useAuthStore((state) => state.user);

  const can = useCallback(
    (resource: string, action?: string): boolean => {
      if (!permissions || permissions.length === 0) return false;
      return permissions.some((p) => {
        if (p.resource === '*' && p.action === '*') return true;
        if (p.resource !== resource) return false;
        if (!action) return true;
        return p.action === action || p.action === '*';
      });
    },
    [permissions]
  );

  const canAny = useCallback(
    (perms: Array<{ resource: string; action?: string }>): boolean => {
      if (!perms || perms.length === 0) return true;
      return perms.some((p) => can(p.resource, p.action));
    },
    [can]
  );

  const canAll = useCallback(
    (perms: Array<{ resource: string; action?: string }>): boolean => {
      if (!perms || perms.length === 0) return true;
      return perms.every((p) => can(p.resource, p.action));
    },
    [can]
  );

  const isRole = useCallback(
    (...roles: Role[]): boolean => {
      if (!user) return false;
      return roles.includes(user.role);
    },
    [user]
  );

  return useMemo(
    () => ({
      can,
      canAny,
      canAll,
      isRole,
      isPrincipal: isRole('PRINCIPAL'),
      isTeacher: isRole('TEACHER'),
      isParent: isRole('PARENT'),
    }),
    [can, canAny, canAll, isRole]
  );
};

export default useAuth;
