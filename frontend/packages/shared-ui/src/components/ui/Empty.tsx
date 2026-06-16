import React, { ReactNode } from 'react';
import { FileQuestion, SearchX, PackageOpen, ShoppingCart } from 'lucide-react';
import { cn } from '../../utils';
import Button from './Button';

type EmptyType = 'default' | 'data' | 'search' | 'network' | 'permission' | 'cart';

interface EmptyProps {
  type?: EmptyType;
  title?: string;
  description?: string;
  icon?: ReactNode;
  actionText?: string;
  onAction?: () => void;
  secondaryActionText?: string;
  onSecondaryAction?: () => void;
  image?: string;
  imageAlt?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const iconMap: Record<EmptyType, ReactNode> = {
  default: <PackageOpen className="w-16 h-16" />,
  data: <FileQuestion className="w-16 h-16" />,
  search: <SearchX className="w-16 h-16" />,
  network: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  permission: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  cart: <ShoppingCart className="w-16 h-16" />,
};

const defaultTexts: Record<EmptyType, { title: string; description: string }> = {
  default: { title: '暂无数据', description: '这里还没有任何内容，点击下方按钮开始添加吧' },
  data: { title: '没有找到相关记录', description: '试试调整筛选条件或添加新数据' },
  search: { title: '未找到匹配结果', description: '检查拼写是否正确，或尝试其他关键词' },
  network: { title: '网络连接异常', description: '请检查您的网络连接，然后重试' },
  permission: { title: '暂无访问权限', description: '您没有权限查看此页面的内容，请联系管理员' },
  cart: { title: '购物车是空的', description: '快去挑选心仪的商品吧' },
};

const sizeClasses = {
  sm: 'py-8',
  md: 'py-16',
  lg: 'py-24',
};

const Empty: React.FC<EmptyProps> = ({
  type = 'default',
  title,
  description,
  icon,
  actionText,
  onAction,
  secondaryActionText,
  onSecondaryAction,
  image,
  imageAlt,
  size = 'md',
  className,
}) => {
  const texts = defaultTexts[type];
  const displayTitle = title ?? texts.title;
  const displayDescription = description ?? texts.description;

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center px-6',
        sizeClasses[size],
        className
      )}
    >
      {image ? (
        <img
          src={image}
          alt={imageAlt ?? displayTitle}
          className="w-40 h-40 object-contain mb-6"
        />
      ) : (
        <div className="mb-6 flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 text-gray-400">
          {icon ?? iconMap[type]}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{displayTitle}</h3>
      <p className="text-sm text-gray-500 mb-8 max-w-md">{displayDescription}</p>
      {(actionText || secondaryActionText) && (
        <div className="flex items-center gap-3">
          {secondaryActionText && (
            <Button variant="ghost" onClick={onSecondaryAction}>
              {secondaryActionText}
            </Button>
          )}
          {actionText && (
            <Button onClick={onAction}>{actionText}</Button>
          )}
        </div>
      )}
    </div>
  );
};

export default Empty;
