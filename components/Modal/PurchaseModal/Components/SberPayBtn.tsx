import clsx from 'clsx';
import LoaderAbsolute from 'components/UI/Loaders/LoaderAbsolute';


interface Props {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export default function SberPayButton({
  onClick,
  disabled = false,
  loading,
  className,
}: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'relative inline-flex items-center justify-center h-[50px] w-[250px]',
        'rounded-iqM bg-[#21a038] text-white overflow-hidden',
        'transition-colors duration-200 ease-out',
        'hover:bg-[#24ad3d] active:bg-[#1c8e30]',
        'disabled:opacity-60 disabled:cursor-not-allowed',
        className
      )}
    >
      {loading ? (
        <LoaderAbsolute
            size="sm"
            borderColor={'border-blue-500'}
          />
        ) : (
        <img
          src="/assets/redesigned/sberPay/SberPay.svg"
          alt="SberPay"
          className="h-full w-full object-contain pointer-events-none"
        />
      )}
    </button>
  );
}
