import React, { ReactNode } from 'react';
import { User } from 'lucide-react';
import { cn } from '../../utils';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  status?: 'online' | 'offline' | 'busy' | 'away';
  ring?: boolean;
  fallback?: ReactNode;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
  '2xl': 'w-20 h-20 text-xl',
};

const statusSizeClasses: Record<AvatarSize, string> = {
  xs: 'w-2 h-2 -bottom-0.5 -right-0.5',
  sm: 'w-2.5 h-2.5 -bottom-0.5 -right-0.5',
  md: 'w-3 h-3 -bottom-0.5 -right-0.5',
  lg: 'w-3.5 h-3.5 -bottom-1 -right-1',
  xl: 'w-4 h-4 -bottom-1 -right-1',
  '2xl': 'w-5 h-5 -bottom-1.5 -right-1.5',
};

const statusColorClasses = {
  online: 'bg-[#4CAF82]',
  offline: 'bg-gray-400',
  busy: 'bg-[#FF6B9D]',
  away: 'bg-[#FF9F43]',
};

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  name,
  size = 'md',
  status,
  ring = false,
  fallback,
  className,
}) => {
  const renderContent = () => {
    if (src) {
      return (
        <img
          src={src}
          alt={alt || name || ''}
          className="w-full h-full object-cover rounded-full"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      );
    }
    if (fallback) return fallback;
    if (name) {
      return (
        <span className="font-semibold text-white">
          {getInitials(name)}
        </span>
      );
    }
    return (
      <User className={cn(sizeClasses[size].split(' ')[0].replace('w-', 'w-1/2 '), 'text-white/80')} />
    );
  };

  const gradientColors = [
    'from-[#4CAF82] to-[#3DA072]',
    'from-[#5B8DEF] to-[#4A7BDA]',
    'from-[#FF9F43] to-[#F08D32]',
    'from-[#FF6B9D] to-[#EC5A8A]',
    'from-[#A78BFA] to-[#8B5CF6]',
    'from-[#14B8A6] to-[#0D9488]',
  ];

  const colorIndex = name
    ? name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % gradientColors.length
    : 0;

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center rounded-full bg-gradient-to-br',
        gradientColors[colorIndex],
        sizeClasses[size],
        ring && 'ring-2 ring-white ring-offset-1',
        className
      )}
    >
      {renderContent()}
      {status && (
        <span
          className={cn(
            'absolute rounded-full border-2 border-white',
            statusSizeClasses[size],
            statusColorClasses[status]
          )}
        />
      )}
    </div>
  );
};

interface AvatarGroupProps {
  children: ReactNode;
  max?: number;
  size?: AvatarSize;
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  max = 5,
  size = 'md',
  className,
}) => {
  const childrenArray = React.Children.toArray(children);
  const displayChildren = childrenArray.slice(0, max);
  const remaining = childrenArray.length - max;

  return (
    <div className={cn('flex items-center -space-x-2', className)}>
      {displayChildren.map((child, index) => (
        <div key={index} style={{ zIndex: displayChildren.length - index }}>
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            'relative inline-flex items-center justify-center rounded-full bg-gray-200 text-gray-600 font-medium border-2 border-white',
            sizeClasses[size]
          )}
          style={{ zIndex: 0 }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};

export default Avatar;
