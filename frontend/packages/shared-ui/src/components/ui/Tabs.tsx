import React, { createContext, useContext, useState, ReactNode } from 'react';
import { cn } from '../../utils';
import { motion } from 'framer-motion';

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabsContext = () => {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tabs components must be used within <Tabs>');
  return context;
};

interface TabsProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'underline' | 'pills' | 'cards';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: ReactNode;
}

const Tabs: React.FC<TabsProps> = ({
  value,
  defaultValue = '',
  onChange,
  variant = 'underline',
  size = 'md',
  className,
  children,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const controlled = value !== undefined;
  const currentValue = controlled ? value! : internalValue;

  const handleChange = (newValue: string) => {
    if (!controlled) setInternalValue(newValue);
    onChange?.(newValue);
  };

  return (
    <TabsContext.Provider value={{ value: currentValue, setValue: handleChange }}>
      <div className={cn('w-full', className)} data-variant={variant} data-size={size}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

interface TabsListProps {
  className?: string;
  children?: ReactNode;
}

const TabsList: React.FC<TabsListProps> = ({ className, children }) => {
  const parent = useContext(TabsContext);
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  return (
    <div
      ref={wrapperRef}
      className={cn(
        'relative inline-flex items-center p-1 bg-gray-100/50 rounded-2xl gap-1',
        className
      )}
    >
      {children}
    </div>
  );
};

interface TabsTriggerProps {
  value: string;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  disabled = false,
  icon,
  className,
  children,
}) => {
  const { value: activeValue, setValue } = useTabsContext();
  const isActive = activeValue === value;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => !disabled && setValue(value)}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 z-10',
        isActive ? 'text-white' : 'text-gray-500 hover:text-gray-700',
        disabled && 'opacity-40 cursor-not-allowed hover:text-gray-500',
        className
      )}
    >
      {isActive && (
        <motion.div
          layoutId="active-tab-bg"
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#4CAF82] to-[#3DA072] shadow-sm"
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}
      {icon && <span className="relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

interface TabsContentProps {
  value: string;
  className?: string;
  children?: ReactNode;
}

const TabsContent: React.FC<TabsContentProps> = ({ value, className, children }) => {
  const { value: activeValue } = useTabsContext();
  if (activeValue !== value) return null;

  return (
    <motion.div
      key={value}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className={cn('mt-6', className)}
    >
      {children}
    </motion.div>
  );
};

export { TabsList, TabsTrigger, TabsContent };
export default Tabs;
