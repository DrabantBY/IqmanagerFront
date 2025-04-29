import clsx from 'clsx';
import { ChangeEvent, TextareaHTMLAttributes } from 'react';

type HTMLInputProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'onChange'
>;

interface TextAreaProps extends HTMLInputProps {
  label?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
}

const TextArea = (props: TextAreaProps) => {
  const {
    label,
    placeholder,
    id,
    value,
    onChange,
    required = true,
    ...restProps
  } = props;

  const changeHandler = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(event);
  };
  return (
    <div className="w-full relative flex flex-col items-start mb-3">
      {label && (
        <label
          htmlFor={id}
          className={clsx('inputLabel mb-2', { noStar: !required })}
        >
          {label}
        </label>
      )}
      {/* <label className="text-sm mb-2">{label}</label> */}
      <div className="textArea">
        <textarea
          placeholder={placeholder}
          rows={5}
          value={value}
          onChange={changeHandler}
          style={{
            width: '100%',
            paddingBottom: '4px',
            paddingTop: '4px',
            paddingLeft: '8px',
            paddingRight: '8px',
            outline: 'none',
          }}
          {...restProps}
        />
      </div>
    </div>
  );
};

export default TextArea;
