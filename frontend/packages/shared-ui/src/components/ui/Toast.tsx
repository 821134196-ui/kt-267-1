import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useUIStore } from '../../store/ui';
import { cn } from '../../utils';
import type { ToastMessage } from '../../types';

const toastConfig = {
  success: {
    icon: CheckCircle2,
    bgClass: 'bg-[#4CAF82]/10 border-[#4CAF82]/20',
    iconClass: 'text-[#4CAF82]',
  },
  error: {
    icon: XCircle,
    bgClass: 'bg-[#FF6B9D]/10 border-[#FF6B9D]/20',
    iconClass: 'text-[#FF6B9D]',
  },
  warning: {
    icon: AlertTriangle,
    bgClass: 'bg-[#FF9F43]/10 border-[#FF9F43]/20',
    iconClass: 'text-[#FF9F43]',
  },
  info: {
    icon: Info,
    bgClass: 'bg-[#5B8DEF]/10 border-[#5B8DEF]/20',
    iconClass: 'text-[#5B8DEF]',
  },
};

interface ToastItemProps {
  toast: ToastMessage;
  onClose: () => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onClose }) => {
  const config = toastConfig[toast.type];
  const IconComponent = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'flex items-start gap-3 min-w-[320px] max-w-md p-4 rounded-2xl border shadow-lg shadow-gray-200/40 backdrop-blur-sm',
        config.bgClass
      )}
    >
      <IconComponent className={cn('w-5 h-5 flex-shrink-0 mt-0.5', config.iconClass)} />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-800 text-sm">{toast.title}</p>
        {toast.message && (
          <p className="mt-1 text-sm text-gray-600">{toast.message}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-black/5 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

interface ToastContainerProps {
  position?: 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';
  maxCount?: number;
}

const positionClasses = {
  'top-right': 'top-4 right-4 items-end',
  'top-left': 'top-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
};

export const ToastContainer: React.FC<ToastContainerProps> = ({
  position = 'top-right',
  maxCount = 5,
}) => {
  const toasts = useUIStore((state) => state.toasts);
  const removeToast = useUIStore((state) => state.removeToast);

  const displayToasts = toasts.slice(-maxCount);

  return (
    <div
      className={cn(
        'fixed z-[100] flex flex-col gap-3 pointer-events-none',
        positionClasses[position]
      )}
      style={{ pointerEvents: 'none' }}
    >
      <AnimatePresence initial={false}>
        {displayToasts.map((toast) => (
          <div key={toast.id} style={{ pointerEvents: 'auto' }}>
            <ToastItem toast={toast} onClose={() => removeToast(toast.id)} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const useToast = () => {
  const addToast = useUIStore((state) => state.addToast);
  const removeToast = useUIStore((state) => state.removeToast);
  const clearToasts = useUIStore((state) => state.clearToasts);

  return {
    success: (title: string, message?: string, duration?: number) =>
      addToast({ type: 'success', title, message, duration }),
    error: (title: string, message?: string, duration?: number) =>
      addToast({ type: 'error', title, message, duration }),
    warning: (title: string, message?: string, duration?: number) =>
      addToast({ type: 'warning', title, message, duration }),
    info: (title: string, message?: string, duration?: number) =>
      addToast({ type: 'info', title, message, duration }),
    custom: (toast: Omit<ToastMessage, 'id'>) => addToast(toast),
    remove: removeToast,
    clear: clearToasts,
  };
};

export default useToast;
