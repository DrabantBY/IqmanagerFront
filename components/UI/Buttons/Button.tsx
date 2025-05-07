import React, { ReactNode } from 'react';
import LoaderAbsolute from '../Loaders/LoaderAbsolute';
import clsx from 'clsx';

type ButtonStylesTypes =
  | 'FANCY'
  | 'PRIMARY'
  | 'TRANSPARENT'
  | 'GHOST'
  | 'ERROR';
type ButtonSizeTypes = 'S' | 'M' | 'L' | 'XL' | 'XXL';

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

const styleMap = {
  base: 'group transition-colors',

  PRIMARY: {
    container:
      'btn-primary bg-iqBlueColor text-white hover:bg-iqLightBlueColor',
    text: 'text-white',
    hoverText: '',
  },

  FANCY: {
    container:
      'relative py-[8px] px-[24px] rounded-iqM bg-iqBlueColor hover:bg-iqAccentColor transition-colors font-bold text-center overflow-hidden group',
    text: 'text-iqAccentColor group-hover:text-iqBlueColor',
    hoverText: '',
  },

  TRANSPARENT: {
    container: 'btn-white',
    text: 'bg-iqGradient text-transparent bg-clip-text',
    hoverText: '',
  },

  GHOST: {
    container: 'relative py-[8px] px-[24px] rounded-iqM bg-white hover:bg-iqLightBlueColor transition-colors font-bold text-center overflow-hidden group',
    text: 'bg-iqBlueColor text-transparent bg-clip-text',
    hoverText: '',
  },

  ERROR: {
    container: 'btn-error px-[24px] py-[8px]',
    text: 'text-iqRed xl:text-lg sm:text-sm',
    hoverText: '',
  },
};

const Button = ({
  type = 'button',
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
  const currentStyle = styleMap[style];

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        overwriteBtnStyle,
        currentStyle.container,
        {
          // Disabled states
          'pointer-events-none disabled:bg-white disabled:text-iqGray':
            disabled && style === 'PRIMARY',
          'pointer-events-none disabled:bg-iqGray disabled:text-iqDarkGray':
            (disabled && style === 'FANCY') || (disabled && style === 'GHOST'),

          // Sizes
          'w-10': size === 'S' && !fullwidth,
          'w-[102px]': size === 'M' && !fullwidth,
          'w-[127px]': size === 'L' && !fullwidth,
          'w-[174px]': size === 'XL' && !fullwidth,
          'w-auto': size === 'XXL' && !fullwidth,
          'w-full': fullwidth,
        },
        styleMap.base,
        className,
      )}
    >
      {/* {(style === 'FANCY' || style === 'PRIMARY') && (
        <div className={style === 'FANCY' ? 'btnOverlay' : 'btnOverlayPrimary'}></div>
      )} */}

      <div className="w-full relative z-20 h-full flex items-center justify-center">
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
            { 'opacity-0': isLoading, 'opacity-100': !isLoading },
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
            },
            !disabled && currentStyle.text,
            'z-20 relative font-bold text-lg text-center md:text-lg sm:text-sm transition-all',
          )}
        >
          {title}
        </span>
      </div>
    </button>
  );
};

export default Button;
