import React from 'react';
import { cn } from '../../utils';

type ProgressVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
type ProgressSize = 'sm' | 'md' | 'lg';

interface ProgressProps {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  size?: ProgressSize;
  showLabel?: boolean;
  label?: string;
  labelPosition?: 'inside' | 'outside' | 'right';
  striped?: boolean;
  animated?: boolean;
  className?: string;
}

const variantClasses: Record<ProgressVariant, string> = {
  primary: 'bg-gradient-to-r from-[#4CAF82] to-[#3DA072]',
  secondary: 'bg-gradient-to-r from-[#5B8DEF] to-[#4A7BDA]',
  success: 'bg-gradient-to-r from-[#4CAF82] to-[#3DA072]',
  warning: 'bg-gradient-to-r from-[#FF9F43] to-[#F08D32]',
  danger: 'bg-gradient-to-r from-[#FF6B9D] to-[#EC5A8A]',
};

const sizeClasses: Record<ProgressSize, { track: string; label: string }> = {
  sm: { track: 'h-1.5 rounded-full', label: 'text-xs' },
  md: { track: 'h-2.5 rounded-full', label: 'text-sm' },
  lg: { track: 'h-4 rounded-lg', label: 'text-sm font-medium' },
};

const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'primary',
  size = 'md',
  showLabel = false,
  label,
  labelPosition = 'right',
  striped = false,
  animated = false,
  className,
}) => {
  const percent = Math.min(Math.max(0, (value / max) * 100), 100);
  const displayLabel = label ?? `${Math.round(percent)}%`;

  return (
    <div className={cn('w-full', className)}>
      {(showLabel && (labelPosition === 'outside' || labelPosition === 'inside')) && (
        <div className="flex items-center justify-between mb-2">
          {labelPosition === 'outside' && (
            <span className={cn('text-gray-600', sizeClasses[size].label)}>
              {displayLabel}
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          'relative w-full bg-gray-100 overflow-hidden',
          sizeClasses[size].track
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out relative',
            variantClasses[variant],
            striped &&
              'bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]',
            animated && 'animate-[progress-stripes_1s_linear_infinite]'
          )}
          style={{ width: `${percent}%` }}
        >
          {showLabel && labelPosition === 'inside' && percent > 15 && (
            <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-medium">
              {displayLabel}
            </span>
          )}
        </div>
        {showLabel && labelPosition === 'right' && (
          <span
            className={cn(
              'absolute top-1/2 -translate-y-1/2 ml-2 text-gray-500',
              sizeClasses[size].label
            )}
            style={{ left: `calc(${percent}% + 8px)` }}
          >
            {displayLabel}
          </span>
        )}
      </div>
    </div>
  );
};

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  variant?: ProgressVariant;
  showLabel?: boolean;
  label?: string;
  className?: string;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  max = 100,
  size = 80,
  strokeWidth = 6,
  variant = 'primary',
  showLabel = true,
  label,
  className,
}) => {
  const percent = Math.min(Math.max(0, (value / max) * 100), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  const strokeColors: Record<ProgressVariant, string> = {
    primary: '#4CAF82',
    secondary: '#5B8DEF',
    success: '#4CAF82',
    warning: '#FF9F43',
    danger: '#FF6B9D',
  };

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F3F4F6"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColors[variant]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-gray-700">
            {label ?? `${Math.round(percent)}%`}
          </span>
        </div>
      )}
    </div>
  );
};

export default Progress;
