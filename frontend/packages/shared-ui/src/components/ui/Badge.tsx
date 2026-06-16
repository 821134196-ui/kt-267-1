import React, { ReactNode } from 'react';
import { cn } from '../../utils';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'default';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  count?: number;
  maxCount?: number;
  icon?: ReactNode;
  rounded?: boolean;
  className?: string;
  children?: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-[#4CAF82]/10 text-[#4CAF82]',
  secondary: 'bg-[#5B8DEF]/10 text-[#5B8DEF]',
  success: 'bg-[#4CAF82]/10 text-[#4CAF82]',
  warning: 'bg-[#FF9F43]/10 text-[#FF9F43]',
  danger: 'bg-[#FF6B9D]/10 text-[#FF6B9D]',
  info: 'bg-[#5B8DEF]/10 text-[#5B8DEF]',
  default: 'bg-gray-100 text-gray-600',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
  lg: 'text-base px-3 py-1.5',
};

const dotSizeClasses: Record<BadgeSize, string> = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
  lg: 'w-2.5 h-2.5',
};

const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  dot = false,
  count,
  maxCount = 99,
  icon,
  rounded = true,
  className,
  children,
}) => {
  const displayCount = count !== undefined ? (count > maxCount ? `${maxCount}+` : count) : null;

  if (dot && !children && count === undefined) {
    return (
      <span
        className={cn(
          'inline-block rounded-full',
          variantClasses[variant].replace('bg-', 'bg-').split(' ')[0].replace('/10', ''),
          dotSizeClasses[size],
          className
        )}
      />
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium',
        variantClasses[variant],
        sizeClasses[size],
        rounded ? 'rounded-full' : 'rounded-lg',
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
      {displayCount !== null && <span>{displayCount}</span>}
    </span>
  );
};

export default Badge;
