import Link from 'next/link';
import Image from 'next/image';
import { FC } from 'react';
import clsx from 'clsx';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

interface CardItemProps {
  imageUrl: string;
  title: string;
  badge?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  imageClassName?: string;
  layoutClassName?: string;
}

export const CardItem: FC<CardItemProps> = ({
  imageUrl,
  title,
  badge,
  href,
  onClick,
  className,
  imageClassName,
  layoutClassName = 'card-layout-right',
}) => {
  return (
    <div
      className={clsx(
        'relative bg-iqSectionBgColor',
        className,
        layoutClassName,
      )}
      onClick={onClick}
    >
      <div className={clsx('relative overflow-hidden', imageClassName)}>
        <Image
          src={imageUrl}
          alt={title}
          fill
          className={clsx(
            'object-cover transition-transform duration-200',
            layoutClassName === 'card-layout-center'
              ? 'object-center'
              : 'object-right',
          )}
        />
        {badge && (
          <span
            className="absolute top-[-75px] right-[-30px] z-10 px-4 py-1 bg-no-repeat bg-contain bg-center text-iqBlueColor text-[9px] text-center font-black"
            style={{
              backgroundImage: `url('/assets/redesigned/popularStars/badge.svg')`,
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              width: '95px',
              height: '95px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="w-full px-[25px] pt-[10px] flex justify-between items-end h-auto md:h-[120px] gap-[10px] md:gap-[50px] pb-[30px] ">
        <h4
          className={clsx(
            'text-iqBlueColor text-[22px] md:text-[33px] leading-tight break-words line-clamp-2',
            layoutClassName === 'card-layout-center'
              ? 'max-w-full'
              : 'max-w-[calc(100%-50px)] md:max-w-[calc(100%-70px)]',
          )}
          style={{ wordBreak: 'break-word' }}
        >
          {title}
        </h4>

        {href ? (
          <Link
            href={href}
            className="mt-2 w-[50px] h-[25px] shrink-0 flex items-center justify-center text-iqLightBlueColor bg-[#D9E0FF] rounded-iqXL  cursor-pointer hover:bg-iqLightBlueColor hover:text-iqBlueColor transition-colors duration-300 transition-transform"
          >
            <ArrowRightAltIcon sx={{ width: 30, height: 30 }} />
          </Link>
        ) : (
          <button
            className="mt-2 w-[50px] h-[25px] shrink-0 flex items-center justify-center text-iqLightBlueColor bg-[#D9E0FF] rounded-iqXL  cursor-pointer hover:bg-iqLightBlueColor hover:text-iqBlueColor transition-colors duration-300 transition-transform"
            onClick={onClick}
          >
            <ArrowRightAltIcon sx={{ width: 30, height: 30 }} />
          </button>
        )}
      </div>
    </div>
  );
};
