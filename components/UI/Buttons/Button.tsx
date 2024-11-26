// todo : refactor all buttons into a single component
import React, { ReactNode } from 'react';
import LoaderAbsolute from '../Loaders/LoaderAbsolute';
import clsx from 'clsx';

type ButtonStylesTypes =
  | 'FANCY'
  | 'PRIMARY'
  | 'TRANSPARENT'
  | 'GHOST'
  | 'ERROR';

type ButtonSizeTypes = 'S' | 'M' | 'L' | 'XL' | "XXL";

interface Props {
  onClick?: (unknown) => void;
  style: ButtonStylesTypes;
  type?: 'button' | 'submit';
  children?: ReactNode;
  title: string;
  isLoading?: boolean;
  disabled?: boolean;
  overwriteBtnStyle?: string;
  size?: ButtonSizeTypes;
  fullwidth?: boolean;
  className?: string;
}
const Button = ({
  type,
  style,
  title,
  children,
  onClick,
  isLoading = false,
  disabled = false,
  overwriteBtnStyle,
  size,
  fullwidth = false,
  className,

}: Props) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        { [overwriteBtnStyle]: overwriteBtnStyle },
        {
          'pointer-events-none disabled:bg-white disabled:text-iqGray bg-none':
            disabled && style === 'PRIMARY',
          'pointer-events-none disabled:bg-iqGray disabled:text-iqDarkGray bg-none':
            (disabled && style === 'FANCY') || (disabled && style === 'GHOST'),
          'btn-primary group': style === 'PRIMARY',
          'btn-secondary group': style === 'FANCY',
          'btn-white group': style === 'GHOST',
          'btn-error group px-[24px] py-[8px]': style === 'ERROR',
          'w-10': size === 'S' && !fullwidth,
          'w-[102px]': size === 'M' && !fullwidth,
          'w-[127px]': size === 'L' && !fullwidth,
          'w-[174px]': size === 'XL' && !fullwidth,
          'w-auto': size === 'XXL' && !fullwidth,
          'w-full': fullwidth,
        },
        'group',
        className,
      )}
    >
      {style === 'FANCY' && <div className="btnOverlay"></div>}
      {style === 'PRIMARY' && <div className="btnOverlayPrimary"></div>}
      <div className="w-full relative z-20 h-full flex items-center justify-center">
        {/* TEXT AND ICONS */}
        {isLoading && (
          <LoaderAbsolute
            size="sm"
            borderColor={
              style === 'TRANSPARENT' || style === 'GHOST'
                ? 'border-blue-500'
                : 'border-white'
            }
          />
        )}
        <div
          className={clsx(
            {
              'opacity-0': isLoading,
              'opacity-100': !isLoading,
            },
            'h-auto w-auto',
          )}
        >
          {children}
        </div>
        <span
          className={clsx(
            {
              'opacity-0': isLoading,
              'opacity-100': !isLoading,
              'text-white':
                (style === 'FANCY' || style === 'PRIMARY') && !disabled,
              'md:text-lg sm:text-sm font-bold text-center group-hover:bg-iqGradient group-hover:text-transparent group-hover:bg-clip-text transition-all':
                style === 'FANCY' || style === 'PRIMARY',
              'bg-iqGradient text-transparent bg-clip-text xl:text-lg sm:text-sm':
                style === 'TRANSPARENT' || style === 'GHOST',
              'text-iqRed xl:text-lg sm:text-sm': style === 'ERROR',
            },
            'transition-all z-20 relative font-bold text-lg',
          )}
        >
          {title}
        </span>
      </div>
    </button>
  );
};

export default Button;
