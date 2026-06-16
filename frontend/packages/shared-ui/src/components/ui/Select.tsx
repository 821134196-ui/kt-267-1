import React, { createContext, useContext, useState, ReactNode, useRef, useEffect, forwardRef, SelectHTMLAttributes } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
  icon?: ReactNode;
}

interface SelectContextValue {
  value: string;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SelectContext = createContext<SelectContextValue | null>(null);

const useSelectContext = () => {
  const context = useContext(SelectContext);
  if (!context) throw new Error('Select components must be used within <Select>');
  return context;
};

type SelectSize = 'sm' | 'md' | 'lg';

interface SelectProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: SelectSize;
  label?: string;
  error?: string;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

const sizeClasses: Record<SelectSize, string> = {
  sm: 'h-9 text-sm px-3',
  md: 'h-11 text-base px-4',
  lg: 'h-14 text-lg px-5',
};

export const Select: React.FC<SelectProps> = ({
  value,
  defaultValue = '',
  onChange,
  placeholder = '请选择',
  size = 'md',
  label,
  error,
  disabled = false,
  children,
  className,
}) => {
  const [internalValue, setInternalValue] = useState(value ?? defaultValue);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const controlled = value !== undefined;
  const currentValue = controlled ? value! : internalValue;

  const handleSelect = (newValue: string) => {
    if (!controlled) setInternalValue(newValue);
    onChange?.(newValue);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = React.Children.toArray(children)
    .filter((child): child is React.ReactElement<SelectItemProps> =>
      React.isValidElement(child) && (child.type as any) === SelectItem
    )
    .find((child) => child.props.value === currentValue);

  return (
    <SelectContext.Provider value={{ value: currentValue, setValue: handleSelect, open, setOpen }}>
      <div className={cn('w-full', className)} ref={containerRef}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
        )}
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setOpen(!open)}
          className={cn(
            'w-full flex items-center justify-between rounded-xl border transition-all duration-200',
            'bg-white text-left',
            error
              ? 'border-[#FF6B9D] focus:ring-2 focus:ring-[#FF6B9D]/20'
              : 'border-gray-200 hover:border-[#4CAF82] focus:border-[#4CAF82] focus:ring-2 focus:ring-[#4CAF82]/20',
            disabled && 'bg-gray-50 opacity-60 cursor-not-allowed',
            sizeClasses[size]
          )}
        >
          <span className={cn(!selectedOption && 'text-gray-400')}>
            {selectedOption ? selectedOption.props.children : placeholder}
          </span>
          <ChevronDown
            className={cn(
              'w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ml-2',
              open && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute z-50 mt-2 w-full bg-white rounded-xl border border-gray-100 shadow-lg shadow-gray-200/50 py-2 overflow-hidden"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
        {error && <p className="mt-1.5 text-xs text-[#FF6B9D]">{error}</p>}
      </div>
    </SelectContext.Provider>
  );
};

interface SelectItemProps {
  value: string;
  disabled?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export const SelectItem: React.FC<SelectItemProps> = ({
  value,
  disabled = false,
  icon,
  children,
  className,
}) => {
  const { value: selectedValue, setValue } = useSelectContext();
  const isSelected = selectedValue === value;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => !disabled && setValue(value)}
      className={cn(
        'w-full px-4 py-2.5 flex items-center justify-between text-left transition-colors duration-150',
        'hover:bg-[#4CAF82]/5',
        isSelected && 'bg-[#4CAF82]/10 text-[#4CAF82]',
        disabled && 'opacity-40 cursor-not-allowed hover:bg-transparent',
        className
      )}
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm">{children}</span>
      </div>
      {isSelected && <Check className="w-4 h-4 text-[#4CAF82]" />}
    </button>
  );
};

export default Select;
