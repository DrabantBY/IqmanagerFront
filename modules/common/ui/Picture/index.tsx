import type { ReactNode } from 'react';

import { memo } from 'react';

import Image from 'next/image';

import { IMAGE_BLUR_DATA, API } from '@common/const';

type CardFigureProps = {
  children?: ReactNode;
  classFigure: string;
  classImage: string;
  src: string;
  alt?: string;
  sizes?: string;
};

export const Picture = memo(
  ({
    children,
    classFigure,
    classImage,
    src,
    alt = 'picture',
    sizes = '340px',
  }: CardFigureProps) => {
    return (
      <figure className={classFigure}>
        <Image
          className={classImage}
          src={API.CLIENT.IMAGE(src)}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA}
          alt={alt}
          fill
          sizes={sizes}
        />
        {children}
      </figure>
    );
  },
);
