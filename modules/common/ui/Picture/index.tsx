import { ReactNode, useRef } from 'react';

import { memo } from 'react';

import Image from 'next/image';

import { IMAGE_BLUR_DATA, API } from '@common/const';

type CardFigureProps = {
  children?: ReactNode;
  classFigure: string;
  classImage: string;
  unoptimized?: boolean;
  src: string;
  alt?: string;
  sizes?: string;
  onClick?: () => void;
};

export const Picture = memo(
  ({
    children,
    classFigure,
    classImage,
    src,
    alt = 'picture',
    sizes = '340px',
    unoptimized = false,
    onClick,
  }: CardFigureProps) => {
    const refImage = useRef<HTMLImageElement | null>(null);

    return (
      <figure className={classFigure} onClick={onClick}>
        <Image
          ref={refImage}
          className={classImage}
          src={
            src?.startsWith('http') || src?.startsWith('/assets')
              ? src
              : API.CLIENT.IMAGE(src)
          }
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized={unoptimized}
          onError={(e) => {
            e.currentTarget.src = '/assets/img/bg_default.jpg';
          }}
        />
        {children}
      </figure>
    );
  },
);
