import clsx from 'clsx';
import { ComponentPropsWithoutRef } from 'react';

export interface Option<T extends string | number> {
  value: T;
  label: string;
}

type SelectedOptions = string[] | number[];

type SelectAttributes = Omit<ComponentPropsWithoutRef<'select'>, 'onChange'>;
type SelectAttributesWithoutValue = Omit<SelectAttributes, 'value'>;

interface MultipleSelectProps<T extends string | number>
  extends SelectAttributesWithoutValue {
  options?: Option<T>[];
  onChange?: (value: SelectedOptions) => void;
  value?: SelectedOptions;
  label?: string;
}

export const MultipleSelect = <T extends string | number>(
  props: MultipleSelectProps<T>,
) => {
  const { options, onChange, value, className, label, id, ...restProps } =
    props;

  const onValueChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { options } = event.target as HTMLSelectElement;
    const selectedOptionValues = Array.from(options)
      .filter((option) => option.selected)
      .map((option) => {
        const value = option.value;
        return isNaN(Number(value)) ? value : Number(value);
      });
    onChange?.(selectedOptionValues as SelectedOptions);
  };

  const stringValue = value?.map(String);

  return (
    <div className="formField">
      <div className={clsx('w-full inputWrapper', className)}>
        {label && (
          <label htmlFor={id} className="inputLabel w-[40%]">
            {label}
          </label>
        )}
        <select
          multiple
          id={id}
          value={stringValue}
          onChange={onValueChange}
          className={clsx(
            'border border-iqGradientColor rounded-[10px] focus:border-iqDarkGradientColor outline-none px-2 py-1 w-full',
          )}
          {...restProps}
        >
          {options?.map((item) => (
            <option
              key={item.value}
              value={item.value}
              className="selection:bg-iqPurple selection:text-white"
            >
              {item.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
