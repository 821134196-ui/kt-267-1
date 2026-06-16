import React, { forwardRef, InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils';

type InputSize = 'sm' | 'md' | 'lg';

interface BaseInputProps {
  label?: string;
  helperText?: string;
  error?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  size?: InputSize;
  inputClassName?: string;
}

export type InputProps = BaseInputProps &
  Omit<InputHTMLAttributes<HTMLInputElement>;

const sizeClasses: Record<InputSize, string> = {
  sm: 'h-9 text-sm px-3',
  md: 'h-11 text-base px-4',
  lg: 'h-14 text-lg px-5',
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      prefix,
      suffix,
      size = 'md',
      className,
      inputClassName,
      disabled,
      ...props
    },
    ref
  ) => {
    const hasError = !!error;

    return (
      <div className={cn('w-full', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
          {props.required && <span className="text-[#FF6B9D] ml-1">*</span>}
        </label>
      )}
      <div
        className={cn(
          'relative flex items-center rounded-xl border transition-all duration-200',
          'bg-white',
          hasError
            ? 'border-[#FF6B9D] focus-within:ring-2 focus-within:ring-[#FF6B9D]/20'
            : 'border-gray-200 focus-within:border-[#4CAF82] focus-within:ring-2 focus-within:ring-[#4CAF82]/20',
          disabled && 'bg-gray-50 opacity-60 cursor-not-allowed',
          sizeClasses[size]
        )}
      >
        {prefix && (
          <div className="flex-shrink-0 mr-2 text-gray-400">
            {prefix}
          </div>
        )}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full bg-transparent outline-none text-gray-800 placeholder:text-gray-400',
            inputClassName
          )}
          {...props}
        />
        {suffix && (
          <div className="flex-shrink-0 ml-2 text-gray-400">
            {suffix}
          </div>
        )}
      </div>
      {hasError && (
        <p className="mt-1.5 text-xs text-[#FF6B9D]">{error}</p>
      )}
      {!hasError && helperText && (
        <p className="mt-1.5 text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
