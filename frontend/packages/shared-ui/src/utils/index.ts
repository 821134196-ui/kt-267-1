import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import relativeTime from 'dayjs/plugin/relativeTime';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import type { Permission, Role, User } from '../types';

dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.locale('zh-cn');

export { dayjs };

export const formatDate = (
  date: string | Date | undefined | null,
  format: string = 'YYYY-MM-DD'
): string => {
  if (!date) return '';
  return dayjs(date).format(format);
};

export const formatDateTime = (
  date: string | Date | undefined | null,
  format: string = 'YYYY-MM-DD HH:mm'
): string => {
  if (!date) return '';
  return dayjs(date).format(format);
};

export const formatTime = (
  date: string | Date | undefined | null,
  format: string = 'HH:mm'
): string => {
  if (!date) return '';
  return dayjs(date).format(format);
};

export const formatRelative = (date: string | Date | undefined | null): string => {
  if (!date) return '';
  return dayjs(date).fromNow();
};

export const formatAge = (birth: string | Date | undefined | null): string => {
  if (!birth) return '';
  const now = dayjs();
  const birthDate = dayjs(birth);
  const years = now.diff(birthDate, 'year');
  const months = now.diff(birthDate.add(years, 'year'), 'month');
  if (years === 0) {
    return `${months}个月`;
  }
  if (months === 0) {
    return `${years}岁`;
  }
  return `${years}岁${months}个月`;
};

export const formatDuration = (minutes: number): string => {
  if (minutes <= 0) return '0分钟';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}分钟`;
  if (mins === 0) return `${hours}小时`;
  return `${hours}小时${mins}分钟`;
};

export const hasRole = (user: User | null | undefined, ...roles: Role[]): boolean => {
  if (!user) return false;
  return roles.includes(user.role);
};

export const isPrincipal = (user: User | null | undefined): boolean => {
  return hasRole(user, 'PRINCIPAL');
};

export const isTeacher = (user: User | null | undefined): boolean => {
  return hasRole(user, 'TEACHER');
};

export const isParent = (user: User | null | undefined): boolean => {
  return hasRole(user, 'PARENT');
};

export const hasPermission = (
  permissions: Permission[] | undefined,
  resource: string,
  action?: string
): boolean => {
  if (!permissions || permissions.length === 0) return false;
  return permissions.some((p) => {
    if (p.resource === '*' && p.action === '*') return true;
    if (p.resource !== resource) return false;
    if (!action) return true;
    return p.action === action || p.action === '*';
  });
};

export const hasAnyPermission = (
  permissions: Permission[] | undefined,
  required: Array<{ resource: string; action?: string }>
): boolean => {
  if (!required || required.length === 0) return true;
  return required.some((req) => hasPermission(permissions, req.resource, req.action));
};

export const hasAllPermissions = (
  permissions: Permission[] | undefined,
  required: Array<{ resource: string; action?: string }>
): boolean => {
  if (!required || required.length === 0) return true;
  return required.every((req) => hasPermission(permissions, req.resource, req.action));
};

export const getChildIdsByParent = (
  parentId: string,
  relations: Array<{ parentId: string; childId: string }>
): string[] => {
  return relations.filter((r) => r.parentId === parentId).map((r) => r.childId);
};

export const filterByChildAccess = <T extends { childId: string }>(
  list: T[],
  accessibleChildIds: string[] | 'all'
): T[] => {
  if (accessibleChildIds === 'all') return list;
  if (!accessibleChildIds || accessibleChildIds.length === 0) return [];
  return list.filter((item) => accessibleChildIds.includes(item.childId));
};

export const filterByClassAccess = <T extends { classId: string }>(
  list: T[],
  accessibleClassIds: string[] | 'all'
): T[] => {
  if (accessibleClassIds === 'all') return list;
  if (!accessibleClassIds || accessibleClassIds.length === 0) return [];
  return list.filter((item) => accessibleClassIds.includes(item.classId));
};

export const genInviteCode = (length: number = 8): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const cn = (...classes: Array<string | undefined | null | false>): string => {
  return classes.filter(Boolean).join(' ');
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const throttle = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastTime = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastTime >= delay) {
      lastTime = now;
      fn(...args);
    }
  };
};

export const downloadFile = (url: string, filename?: string): void => {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || '';
  a.target = '_blank';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
};

export const getTemperatureStatus = (
  value: number
): { status: 'normal' | 'low' | 'high'; color: string; label: string } => {
  if (value < 36) return { status: 'low', color: '#5B8DEF', label: '体温偏低' };
  if (value <= 37.3) return { status: 'normal', color: '#4CAF82', label: '体温正常' };
  if (value <= 38) return { status: 'high', color: '#FF9F43', label: '低烧' };
  return { status: 'high', color: '#FF6B9D', label: '高烧' };
};

export const getSeverityColor = (
  severity: 'low' | 'medium' | 'high' | 'critical'
): string => {
  const map = {
    low: '#4CAF82',
    medium: '#FF9F43',
    high: '#FF6B9D',
    critical: '#EF4444',
  };
  return map[severity];
};

export const getSeverityLabel = (
  severity: 'low' | 'medium' | 'high' | 'critical'
): string => {
  const map = {
    low: '轻微',
    medium: '中等',
    high: '严重',
    critical: '危急',
  };
  return map[severity];
};

export const getLeaveStatusInfo = (
  status: 'pending' | 'approved' | 'rejected'
): { color: string; label: string; bgColor: string } => {
  const map = {
    pending: { color: '#FF9F43', label: '待审批', bgColor: '#FFF7ED' },
    approved: { color: '#4CAF82', label: '已通过', bgColor: '#ECFDF5' },
    rejected: { color: '#FF6B9D', label: '已拒绝', bgColor: '#FFF1F2' },
  };
  return map[status];
};

export const calcBMI = (heightCm: number, weightKg: number): number => {
  if (heightCm <= 0 || weightKg <= 0) return 0;
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(1));
};

export const getBMIStatus = (
  bmi: number
): { status: string; color: string } => {
  if (bmi <= 0) return { status: '-', color: '#9CA3AF' };
  if (bmi < 18.5) return { status: '偏瘦', color: '#5B8DEF' };
  if (bmi < 24) return { status: '正常', color: '#4CAF82' };
  if (bmi < 28) return { status: '偏胖', color: '#FF9F43' };
  return { status: '肥胖', color: '#FF6B9D' };
};

export const paginationRange = (
  current: number,
  total: number,
  display: number = 5
): Array<number | '...'> => {
  const result: Array<number | '...'> = [];
  const half = Math.floor(display / 2);
  let start = Math.max(1, current - half);
  let end = Math.min(total, start + display - 1);
  if (end - start + 1 < display) {
    start = Math.max(1, end - display + 1);
  }
  if (start > 1) {
    result.push(1);
    if (start > 2) result.push('...');
  }
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  if (end < total) {
    if (end < total - 1) result.push('...');
    result.push(total);
  }
  return result;
};
