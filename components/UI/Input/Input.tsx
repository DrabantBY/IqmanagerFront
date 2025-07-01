import clsx from 'clsx';
import { ComponentPropsWithRef, ForwardedRef, forwardRef } from 'react';

type InputAttributes = ComponentPropsWithRef<'input'>;
interface InputProps extends InputAttributes {
  label?: string;
  multiple?: boolean;
  className?: string;
  inputClassname?: string;
  formFieldClassname?: string;
  disable?: boolean;
}

const Input = (props: InputProps, ref: ForwardedRef<HTMLInputElement>) => {
  const {
    className,
    inputClassname,
    formFieldClassname,
    label,
    id,
    multiple,
    required = true,
    disable = false,
    type,
    ...restProps
  } = props;
  return (
    <div className={formFieldClassname ? formFieldClassname : 'formField'}>
      <div className={clsx('w-full inputWrapper', className)}>
        {label && (
          <label
            htmlFor={id}
            className={clsx('inputLabel', { noStar: !required })}
          >
            {label}
          </label>
        )}
        <input
          id={id}
          type={type}
          ref={ref}
          name="name"
          multiple={multiple ? true : false}
          className={clsx(
            'border border-iqBlueColor disabled:bg-iqGray disabled:text-iqDarkGray disabled:border-iqkGray focus-within:border-iqDarkGradientColor focus-visible:border-iqDarkGradientColor',
            'flex-shrink-0 p-2 h-10 w-[70%] bg-iqBg text-sm text-iqDarkGray rounded-[10px] transition-all outline-none border-2 border-solid border-transparent',
            inputClassname,
          )}
          disabled={disable}
          {...restProps}
        />
      </div>
    </div>
  );
};

const component = forwardRef<HTMLInputElement, InputProps>(Input);

export { component as Input };
