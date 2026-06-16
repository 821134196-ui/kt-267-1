import React, { InputHTMLAttributes, ReactNode, forwardRef, useState } from 'react';
import { cn } from '../../utils';

interface BaseRadioProps {
  label?: ReactNode;
  error?: string;
  description?: string;
}

export type RadioProps = BaseRadioProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, error, description, className, disabled, children, ...props }, ref) => {
    return (
      <label
        className={cn(
          'inline-flex items-start gap-3 cursor-pointer group',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
      >
        <span className="relative mt-0.5 flex-shrink-0">
          <input
            ref={ref}
            type="radio"
            disabled={disabled}
            className="peer w-4 h-4 opacity-0 absolute inset-0 cursor-pointer"
            {...props}
          />
          <span
            className={cn(
              'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200',
              'peer-checked:border-[#4CAF82] peer-checked:bg-[#4CAF82]',
              'peer-not-checked:border-gray-300 bg-white',
              'peer-focus:ring-2 peer-focus:ring-[#4CAF82]/20',
              error ? 'border-[#FF6B9D]' : 'group-hover:border-[#4CAF82]/60'
            )}
          >
            <span className="w-2 h-2 rounded-full bg-white scale-0 peer-checked:scale-100 transition-transform duration-200" />
          </span>
        </span>
        <span className="flex-1 min-w-0">
          {label && (
            <span className={cn('text-sm font-medium text-gray-700', disabled && 'text-gray-400')}>
              {label}
            </span>
          )}
          {children}
          {description && !error && (
            <p className="mt-0.5 text-xs text-gray-500">{description}</p>
          )}
          {error && <p className="mt-0.5 text-xs text-[#FF6B9D]">{error}</p>}
        </span>
      </label>
    );
  }
);

Radio.displayName = 'Radio';

interface RadioGroupOption {
  label: ReactNode;
  value: string;
  disabled?: boolean;
  description?: string;
}

interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: RadioGroupOption[];
  name?: string;
  direction?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  value,
  defaultValue,
  onChange,
  options,
  name = `radio-${Math.random().toString(36).slice(2, 9)}`,
  direction = 'vertical',
  size = 'md',
  disabled,
  className,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const controlled = value !== undefined;
  const currentValue = controlled ? value! : internalValue;

  const handleChange = (newValue: string) => {
    if (!controlled) setInternalValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div
      className={cn(
        direction === 'horizontal' ? 'flex flex-wrap items-start gap-6' : 'flex flex-col gap-3',
        className
      )}
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          checked={currentValue === option.value}
          onChange={() => handleChange(option.value)}
          disabled={disabled || option.disabled}
          label={option.label}
          description={option.description}
        />
      ))}
    </div>
  );
};

export default Radio;
