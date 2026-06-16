import React, { ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils';

type TagVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'default';

interface TagProps {
  variant?: TagVariant;
  color?: string;
  closable?: boolean;
  onClose?: () => void;
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

const variantClasses: Record<TagVariant, string> = {
  primary: 'bg-[#4CAF82]/15 text-[#4CAF82] border-[#4CAF82]/30',
  secondary: 'bg-[#5B8DEF]/15 text-[#5B8DEF] border-[#5B8DEF]/30',
  success: 'bg-[#4CAF82]/15 text-[#4CAF82] border-[#4CAF82]/30',
  warning: 'bg-[#FF9F43]/15 text-[#FF9F43] border-[#FF9F43]/30',
  danger: 'bg-[#FF6B9D]/15 text-[#FF6B9D] border-[#FF6B9D]/30',
  default: 'bg-gray-100 text-gray-600 border-gray-200',
};

const Tag: React.FC<TagProps> = ({
  variant = 'default',
  color,
  closable = false,
  onClose,
  icon,
  className,
  children,
}) => {
  const customStyle = color
    ? {
        backgroundColor: `${color}15`,
        color: color,
        borderColor: `${color}30`,
      }
    : undefined;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border px-2.5 py-1 text-xs font-medium rounded-full',
        !color && variantClasses[variant],
        className
      )}
      style={customStyle}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
      {closable && (
        <button
          type="button"
          onClick={onClose}
          className="flex-shrink-0 ml-0.5 -mr-0.5 w-4 h-4 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};

export default Tag;
