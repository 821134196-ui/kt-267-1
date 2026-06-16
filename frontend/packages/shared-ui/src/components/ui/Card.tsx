import React, { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CardProps {
  hoverable?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  bordered?: boolean;
}

export type CardComponentProps = CardProps &
  Omit<HTMLMotionProps<'div'>,
  'children' | 'className' | 'style'>;

const shadowClasses: Record<NonNullable<CardProps['shadow']>, string> = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md shadow-gray-100',
  lg: 'shadow-lg shadow-gray-100/50',
};

const paddingClasses: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const Card: React.FC<CardComponentProps & { children?: ReactNode }> = ({
  hoverable = false,
  shadow = 'md',
  padding = 'md',
  bordered = true,
  className,
  children,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'bg-white rounded-2xl',
        bordered && 'border border-gray-100',
        shadowClasses[shadow],
        paddingClasses[padding],
        hoverable &&
          'transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:shadow-gray-200/60',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface CardHeaderProps {
  className?: string;
  children?: ReactNode;
}

const CardHeader: React.FC<CardHeaderProps> = ({ className, children }) => (
  <div className={cn('mb-4', className)}>{children}</div>
);

interface CardTitleProps {
  className?: string;
  children?: ReactNode;
}

const CardTitle: React.FC<CardTitleProps> = ({ className, children }) => (
  <h3
    className={cn('text-lg font-semibold text-gray-800', className)}
  >
    {children}
  </h3>
);

interface CardDescriptionProps {
  className?: string;
  children?: ReactNode;
}

const CardDescription: React.FC<CardDescriptionProps> = ({ className, children }) => (
  <p className={cn('text-sm text-gray-500 mt-1', className)}>{children}</p>
);

interface CardContentProps {
  className?: string;
  children?: ReactNode;
}

const CardContent: React.FC<CardContentProps> = ({ className, children }) => (
  <div className={cn('', className)}>{children}</div>
);

interface CardFooterProps {
  className?: string;
  children?: ReactNode;
}

const CardFooter: React.FC<CardFooterProps> = ({ className, children }) => (
  <div
    className={cn('mt-6 pt-4 border-t border-gray-100 flex items-center justify-between', className)}
  >
    {children}
  </div>
);

export { CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
export default Card;
