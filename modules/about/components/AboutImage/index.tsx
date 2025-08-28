import { memo } from 'react';
import Image from 'next/image';

import styles from './styles.module.scss';

type AboutImageProps = {
  srcImage: string;
  alt?: string;
  sizes?: string;
};

export const AboutImage = memo(
  ({ srcImage, alt = 'section picture', sizes = '350px' }: AboutImageProps) => {
    return (
      <figure className={styles.aboutFigure}>
        <Image
          className={styles.aboutImage}
          src={srcImage}
          alt={alt}
          fill
          sizes={sizes}
        />
      </figure>
    );
  },
);
