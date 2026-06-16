import React, { InputHTMLAttributes, ReactNode, forwardRef } from 'react';
import { Check, Minus } from 'lucide-react';
import { cn } from '../../utils';

interface BaseCheckboxProps {
  label?: ReactNode;
  indeterminate?: boolean;
  error?: string;
  description?: string;
}

export type CheckboxProps = BaseCheckboxProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    { label, indeterminate = false, error, description, className, disabled, children, ...props },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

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
            ref={(node) => {
              inputRef.current = node;
              if (typeof ref === 'function') {
                ref(node);
              } else if (ref) {
                (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
              }
            }}
            type="checkbox"
            disabled={disabled}
            className="peer w-4 h-4 opacity-0 absolute inset-0 cursor-pointer"
            {...props}
          />
          <span
            className={cn(
              'w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200',
              'peer-checked:border-[#4CAF82] peer-checked:bg-[#4CAF82]',
              'peer-not-checked:border-gray-300 bg-white',
              'peer-focus:ring-2 peer-focus:ring-[#4CAF82]/20',
              indeterminate && 'border-[#4CAF82] bg-[#4CAF82]',
              error ? 'border-[#FF6B9D]' : 'group-hover:border-[#4CAF82]/60'
            )}
          >
            <Check
              className={cn(
                'w-3.5 h-3.5 text-white transition-transform duration-200',
                indeterminate ? 'hidden' : 'peer-checked:scale-100 scale-0'
              )}
            />
            <Minus className={cn('w-3.5 h-3.5 text-white', !indeterminate && 'hidden')} />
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

Checkbox.displayName = 'Checkbox';

interface CheckboxGroupOption {
  label: ReactNode;
  value: string;
  disabled?: boolean;
  description?: string;
}

interface CheckboxGroupProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  options: CheckboxGroupOption[];
  direction?: 'horizontal' | 'vertical';
  disabled?: boolean;
  className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  value,
  defaultValue = [],
  onChange,
  options,
  direction = 'vertical',
  disabled,
  className,
}) => {
  const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue);
  const controlled = value !== undefined;
  const currentValue = controlled ? value! : internalValue;

  const handleChange = (optionValue: string, checked: boolean) => {
    let newValue: string[];
    if (checked) {
      newValue = [...currentValue, optionValue];
    } else {
      newValue = currentValue.filter((v) => v !== optionValue);
    }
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
        <Checkbox
          key={option.value}
          value={option.value}
          checked={currentValue.includes(option.value)}
          onChange={(e) => handleChange(option.value, (e.target as HTMLInputElement).checked)}
          disabled={disabled || option.disabled}
          label={option.label}
          description={option.description}
        />
      ))}
    </div>
  );
};

export default Checkbox;
