import React, { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';

export interface DropdownItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

interface DropdownProps {
  trigger?: ReactNode;
  items: DropdownItem[];
  triggerClassName?: string;
  menuClassName?: string;
  placement?: 'bottom-start' | 'bottom-end' | 'bottom-center';
  onSelect?: (key: string) => void;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  triggerClassName,
  menuClassName,
  placement = 'bottom-start',
  onSelect,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const placementClasses = {
    'bottom-start': 'left-0',
    'bottom-end': 'right-0',
    'bottom-center': 'left-1/2 -translate-x-1/2',
  };

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled || item.divider) return;
    item.onClick?.();
    onSelect?.(item.key);
    setOpen(false);
  };

  const defaultTrigger = (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-[#4CAF82] hover:text-[#4CAF82] transition-all',
        triggerClassName
      )}
    >
      操作
      <ChevronDown className={cn('w-4 h-4 transition-transform', open && 'rotate-180')} />
    </button>
  );

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <div onClick={() => setOpen(!open)}>{trigger ?? defaultTrigger}</div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute z-50 mt-2 min-w-[160px] py-1.5 bg-white rounded-xl shadow-xl shadow-gray-200/60 border border-gray-100 overflow-hidden',
              placementClasses[placement],
              menuClassName
            )}
          >
            {items.map((item) =>
              item.divider ? (
                <div key={item.key} className="my-1.5 border-t border-gray-100" />
              ) : (
                <button
                  key={item.key}
                  type="button"
                  disabled={item.disabled}
                  onClick={() => handleItemClick(item)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-colors duration-150',
                    item.danger
                      ? 'text-[#FF6B9D] hover:bg-[#FF6B9D]/5'
                      : 'text-gray-700 hover:bg-gray-50',
                    item.disabled && 'opacity-40 cursor-not-allowed hover:bg-transparent'
                  )}
                >
                  {item.icon && <span className="flex-shrink-0 w-4 h-4">{item.icon}</span>}
                  {item.label}
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
