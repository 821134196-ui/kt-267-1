import React, { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[95vw] max-h-[95vh]',
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: ModalSize;
  children?: ReactNode;
  footer?: ReactNode;
  showClose?: boolean;
  closeOnOverlayClick?: boolean;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  description,
  size = 'md',
  children,
  footer,
  showClose = true,
  closeOnOverlayClick = true,
  className,
}) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={closeOnOverlayClick ? onClose : undefined}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={cn(
              'fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
              'w-full bg-white rounded-3xl shadow-2xl',
              sizeClasses[size],
              className
            )}
          >
            {(title || showClose) && (
              <div className="px-8 pt-8 pb-4 flex items-start justify-between">
                <div>
                  {title && (
                    <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                  )}
                  {description && (
                    <p className="mt-2 text-sm text-gray-500">{description}</p>
                  )}
                </div>
                {showClose && (
                  <button
                    onClick={onClose}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors flex-shrink-0 ml-4"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
            <div
              className={cn(
                'px-8 pb-6 overflow-y-auto',
                size === 'full' ? 'max-h-[calc(95vh-200px)]' : ''
              )}
            >
              {children}
            </div>
            {footer && (
              <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50/50 rounded-b-3xl">
                {footer}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface ModalFooterProps {
  onCancel?: () => void;
  onConfirm?: () => void;
  cancelText?: string;
  confirmText?: string;
  confirmLoading?: boolean;
  confirmDisabled?: boolean;
  cancelDisabled?: boolean;
  hideCancel?: boolean;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  onCancel,
  onConfirm,
  cancelText = '取消',
  confirmText = '确定',
  confirmLoading = false,
  confirmDisabled = false,
  cancelDisabled = false,
  hideCancel = false,
}) => (
  <div className="flex items-center justify-end gap-3">
    {!hideCancel && (
      <Button variant="ghost" onClick={onCancel} disabled={cancelDisabled}>
        {cancelText}
      </Button>
    )}
    <Button
      onClick={onConfirm}
      loading={confirmLoading}
      disabled={confirmDisabled}
    >
      {confirmText}
    </Button>
  </div>
);

interface ConfirmModalProps extends Omit<ModalProps, 'footer' | 'open'> {
  open: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  confirmLoading?: boolean;
  confirmVariant?: 'primary' | 'danger' | 'warning';
  icon?: ReactNode;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  onConfirm,
  onCancel,
  title,
  description,
  confirmText = '确定',
  cancelText = '取消',
  confirmLoading = false,
  confirmVariant = 'primary',
  icon,
  children,
  size = 'sm',
  ...props
}) => {
  const handleClose = () => {
    onCancel?.();
  };

  return (
    <Modal
      {...props}
      open={open}
      onClose={handleClose}
      title={title}
      description={description}
      size={size}
      footer={
        <div className="flex items-center justify-end gap-3">
          <Button variant="ghost" onClick={handleClose}>
            {cancelText}
          </Button>
          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            loading={confirmLoading}
          >
            {confirmText}
          </Button>
        </div>
      }
    >
      {icon && (
        <div className="mb-4 flex justify-center">{icon}</div>
      )}
      {children}
    </Modal>
  );
};

export default Modal;
