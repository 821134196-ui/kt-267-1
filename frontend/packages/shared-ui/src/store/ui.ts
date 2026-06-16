import { create } from 'zustand';
import type { ThemeMode, ToastMessage, ID } from '../types';

interface UIState {
  sidebarCollapsed: boolean;
  theme: ThemeMode;
  isLoading: boolean;
  loadingText: string;
  toasts: ToastMessage[];
  currentClassId: ID | null;
  language: 'zh-CN' | 'en-US';
}

interface UIActions {
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  showLoading: (text?: string) => void;
  hideLoading: () => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: ID) => void;
  clearToasts: () => void;
  setCurrentClassId: (classId: ID | null) => void;
  setLanguage: (lang: 'zh-CN' | 'en-US') => void;
}

export type UIStore = UIState & UIActions;

const generateId = (): string => {
  return `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const useUIStore = create<UIStore>((set, get) => ({
  sidebarCollapsed: false,
  theme: 'light',
  isLoading: false,
  loadingText: '加载中...',
  toasts: [],
  currentClassId: null,
  language: 'zh-CN',

  toggleSidebar: () => {
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  },

  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed });
  },

  toggleTheme: () => {
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
  },

  setTheme: (theme) => {
    set({ theme });
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  },

  showLoading: (text = '加载中...') => {
    set({ isLoading: true, loadingText: text });
  },

  hideLoading: () => {
    set({ isLoading: false, loadingText: '加载中...' });
  },

  addToast: (toast) => {
    const id = generateId();
    const duration = toast.duration ?? 3000;
    const newToast: ToastMessage = { ...toast, id };
    set((state) => ({ toasts: [...state.toasts, newToast] }));
    if (duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, duration);
    }
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },

  clearToasts: () => {
    set({ toasts: [] });
  },

  setCurrentClassId: (classId) => {
    set({ currentClassId: classId });
  },

  setLanguage: (lang) => {
    set({ language: lang });
  },
}));

export default useUIStore;
