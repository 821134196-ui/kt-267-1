import React, { useState } from 'react';
import { cn } from '../../utils';

type SwitchSize = 'sm' | 'md' | 'lg';

interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: SwitchSize;
  disabled?: boolean;
  loading?: boolean;
  label?: React.ReactNode;
  labelPosition?: 'left' | 'right';
  checkedChildren?: React.ReactNode;
  unCheckedChildren?: React.ReactNode;
  className?: string;
}

const sizeConfig: Record<SwitchSize, {
  track: string;
  thumb: string;
  translate: string;
  text: string;
}> = {
  sm: {
    track: 'w-9 h-5',
    thumb: 'w-3.5 h-3.5',
    translate: 'translate-x-[18px]',
    text: 'text-[10px] px-1.5',
  },
  md: {
    track: 'w-11 h-6',
    thumb: 'w-4.5 h-4.5',
    translate: 'translate-x-[22px]',
    text: 'text-xs px-2',
  },
  lg: {
    track: 'w-14 h-8',
    thumb: 'w-6 h-6',
    translate: 'translate-x-[28px]',
    text: 'text-sm px-2.5',
  },
};

const Switch: React.FC<SwitchProps> = ({
  checked,
  defaultChecked = false,
  onChange,
  size = 'md',
  disabled = false,
  loading = false,
  label,
  labelPosition = 'right',
  checkedChildren,
  unCheckedChildren,
  className,
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const controlled = checked !== undefined;
  const currentChecked = controlled ? checked! : internalChecked;
  const config = sizeConfig[size];

  const handleClick = () => {
    if (disabled || loading) return;
    const newValue = !currentChecked;
    if (!controlled) setInternalChecked(newValue);
    onChange?.(newValue);
  };

  const switchElement = (
    <button
      type="button"
      role="switch"
      aria-checked={currentChecked}
      disabled={disabled || loading}
      onClick={handleClick}
      className={cn(
        'relative inline-flex items-center rounded-full transition-all duration-300 ease-in-out flex-shrink-0',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4CAF82]/30',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        config.track,
        currentChecked
          ? 'bg-gradient-to-r from-[#4CAF82] to-[#3DA072]'
          : 'bg-gray-200 hover:bg-gray-300'
      )}
    >
      <span
        className={cn(
          'absolute inline-flex items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 ease-in-out',
          config.thumb,
          currentChecked ? config.translate : 'translate-x-[3px]',
          loading && 'animate-pulse'
        )}
      >
        {loading && (
          <svg className="animate-spin h-3 w-3 text-gray-400" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
      </span>
      {(checkedChildren || unCheckedChildren) && (
        <span
          className={cn(
            'absolute inset-0 flex items-center justify-between font-medium text-white',
            config.text
          )}
        >
          <span className={cn(currentChecked ? 'opacity-0' : 'opacity-100', 'transition-opacity')}>
            {unCheckedChildren}
          </span>
          <span className={cn(!currentChecked ? 'opacity-0' : 'opacity-100', 'transition-opacity')}>
            {checkedChildren}
          </span>
        </span>
      )}
    </button>
  );

  if (!label) {
    return <div className={className}>{switchElement}</div>;
  }

  return (
    <label
      className={cn(
        'inline-flex items-center gap-3 cursor-pointer',
        disabled && 'cursor-not-allowed opacity-60',
        className
      )}
    >
      {labelPosition === 'left' && (
        <span className="text-sm font-medium text-gray-700 select-none">{label}</span>
      )}
      {switchElement}
      {labelPosition === 'right' && (
        <span className="text-sm font-medium text-gray-700 select-none">{label}</span>
      )}
    </label>
  );
};

export default Switch;
