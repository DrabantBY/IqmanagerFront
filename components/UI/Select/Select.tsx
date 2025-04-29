import clsx from 'clsx';
import { ComponentPropsWithoutRef } from 'react';

export interface Option<T extends string | number> {
  value: T;
  label: string;
}

type SelectAttributes = Omit<ComponentPropsWithoutRef<'select'>, 'onChange'>;

interface SelectProps<T extends string | number> extends SelectAttributes {
  options?: Option<T>[];
  onChange?: (value: T) => void;
  value?: string | number;
  label?: string;
}

export const Select = <T extends string | number>(props: SelectProps<T>) => {
  const {
    options,
    onChange,
    value,
    className,
    label,
    required = true,
    id,
    ...restProps
  } = props;

  const onValueChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onChange?.(event.target.value as T);
  };

  return (
    <div className="formField">
      <div className={clsx('w-full inputWrapper', className)}>
        {label && (
          <label
            htmlFor={id}
            className={clsx('inputLabel w-[40%]', { noStar: !required })}
          >
            {label}
          </label>
        )}
        <select
          id={id}
          value={value ?? ''}
          onChange={onValueChange}
          className={clsx(
            'border border-iqGradientColor rounded-[10px] focus:border-iqDarkGradientColor outline-none px-2 py-1 w-full',
          )}
          {...restProps}
        >
          {options?.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
