import React, { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react';
import { cn } from '../../utils';
import { motion, HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'warning';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  rounded?: boolean;
}

export type ButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#4CAF82] to-[#3DA072] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-[#5B8DEF] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'border-2 border-[#4CAF82] text-[#4CAF82] bg-transparent hover:bg-[#4CAF82]/5',
  ghost:
    'bg-transparent text-gray-600 hover:bg-gray-100',
  danger:
    'bg-[#FF6B9D] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  warning:
    'bg-[#FF9F43] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'px-3 py-1.5 text-xs',
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-6 py-3 text-lg',
  xl: 'px-8 py-4 text-xl',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconPosition = 'left',
      fullWidth = false,
      rounded = false,
      disabled,
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const iconElement = icon && (
      <span
        className={cn(
          'inline-flex items-center justify-center',
          children && (iconPosition === 'left' ? 'mr-2' : 'ml-2')
        )}
      >
        {icon}
      </span>
    );

    const loadingElement = loading && (
      <svg
        className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    );

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        whileHover={!isDisabled ? { scale: 1.02 } : undefined}
        whileTap={!isDisabled ? { scale: 0.98 } : undefined}
        className={cn(
          'inline-flex items-center justify-center',
          'font-medium',
          rounded ? 'rounded-full' : 'rounded-xl',
          'transition-all duration-200 ease-out',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4CAF82]/50',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {loadingElement}
        {!loading && iconPosition === 'left' && iconElement}
        {children}
        {!loading && iconPosition === 'right' && iconElement}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
