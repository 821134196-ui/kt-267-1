import React from 'react';
import { cn } from '../../utils';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: number | string;
  height?: number | string;
  lines?: number;
  className?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  width,
  height,
  lines = 1,
  className,
}) => {
  const baseClasses = 'relative overflow-hidden bg-gray-100 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent';

  const getVariantClasses = () => {
    switch (variant) {
      case 'circular':
        return 'rounded-full';
      case 'rectangular':
        return 'rounded-none';
      case 'rounded':
        return 'rounded-xl';
      case 'text':
      default:
        return 'rounded-lg';
    }
  };

  const getDefaultSize = () => {
    if (width || height) {
      return {
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      };
    }
    switch (variant) {
      case 'circular':
        return { width: '40px', height: '40px' };
      case 'text':
        return { width: '100%', height: '16px' };
      case 'rectangular':
      case 'rounded':
      default:
        return { width: '100%', height: '120px' };
    }
  };

  const size = getDefaultSize();

  if (variant === 'text' && lines > 1) {
    return (
      <div className={cn('space-y-3', className)}>
        {Array.from({ length: lines }, (_, i) => (
          <div
            key={i}
            className={cn(baseClasses, getVariantClasses())}
            style={{
              width: i === lines - 1 ? '60%' : size.width,
              height: size.height,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseClasses, getVariantClasses(), className)}
      style={{ width: size.width, height: size.height }}
    />
  );
};

interface SkeletonCardProps {
  className?: string;
  showHeader?: boolean;
  bodyLines?: number;
  showFooter?: boolean;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  className,
  showHeader = true,
  bodyLines = 3,
  showFooter = false,
}) => (
  <div className={cn('bg-white rounded-2xl border border-gray-100 shadow-md p-6', className)}>
    {showHeader && (
      <div className="mb-6 flex items-center justify-between">
        <div className="space-y-2 w-1/2">
          <Skeleton variant="text" height={20} width="70%" />
          <Skeleton variant="text" height={14} width="50%" />
        </div>
        <Skeleton variant="rounded" width={48} height={32} />
      </div>
    )}
    <Skeleton variant="text" lines={bodyLines} />
    {showFooter && (
      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
        <Skeleton variant="rounded" width={80} height={36} />
        <Skeleton variant="rounded" width={100} height={36} />
      </div>
    )}
  </div>
);

interface SkeletonTableProps {
  className?: string;
  columns?: number;
  rows?: number;
}

export const SkeletonTable: React.FC<SkeletonTableProps> = ({
  className,
  columns = 5,
  rows = 5,
}) => (
  <div className={cn('bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden', className)}>
    <div className="bg-gray-50/80 px-4 py-3 flex gap-4">
      {Array.from({ length: columns }, (_, i) => (
        <Skeleton
          key={i}
          variant="text"
          width={`${100 / columns}%`}
          height={14}
        />
      ))}
    </div>
    <div className="px-4 py-3 space-y-4">
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4 items-center">
          {Array.from({ length: columns }, (_, colIndex) => (
            <Skeleton
              key={colIndex}
              variant="text"
              width={
                colIndex === 0
                  ? `${(100 / columns) * 0.6}%`
                  : `${100 / columns}%`
              }
              height={colIndex === 0 ? 32 : 14}
              className={colIndex === 0 ? 'rounded-full' : ''}
            />
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Skeleton;
