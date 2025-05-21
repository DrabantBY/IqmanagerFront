import { useField } from 'formik';
import clsx from 'clsx';
import Link from 'next/link';

interface Props {
  name: string;
  label?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  linkHref?: string;
  linkText?: React.ReactNode;
  afterLink?: React.ReactNode;
  className?: string;
};

const AgreementCheckbox: React.FC<Props> = ({
  name,
  label,
  linkHref,
  linkText,
  afterLink,
  className,
}) => {
  const [field, meta, helpers] = useField<boolean>({
    name,
    type: 'checkbox',
  });
  const { value, ...fieldWithoutValue } = field;
  const renderCaption = () => {
    const chunks: React.ReactNode[] = [];

    if (label)
      chunks.push(
        typeof label === 'function' ? label(field.value) : label,
        ' '
      );

    if (linkHref)
      chunks.push(
        <Link
          key="link"
          href={linkHref}
          target="_blank"
          className="text-indigo-500 font-semibold underline-offset-2 hover:underline"
        >
          {linkText}
        </Link>,
        ' '
      );

    if (afterLink) chunks.push(afterLink);

    return chunks;
  };

  return (
    <div className={clsx('flex flex-col w-full mb-4', className)}>
      <label className="flex gap-2 items-start cursor-pointer select-none">
        <span
          onClick={() => helpers.setValue(!field.value)}
          className={clsx(
            'mt-1 h-4 w-4 rounded-[4px] border-4 flex-shrink-0',
            field.value
              ? 'border-iqGradientColor bg-iqGradientColor/60'
              : 'border-iqGray bg-transparent'
          )}
        >
          {field.value && (
            <span className="block h-2 w-2 m-px bg-white rounded-xs" />
          )}
        </span>

        <input
          type="checkbox"
          checked={value}
          {...fieldWithoutValue}
          className="absolute opacity-0 pointer-events-none"
        />

        <span className="text-sm text-justify">{renderCaption()}</span>
      </label>

      {meta.touched && meta.error && (
        <span className="text-xs text-red-500 mt-1">{meta.error}</span>
      )}
    </div>
  );
};

export default AgreementCheckbox;
