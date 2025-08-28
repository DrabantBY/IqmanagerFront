import { memo } from 'react';
import Image from 'next/image';

import { CLIENT_SERVER_BASE } from 'consts/url';

import { IMAGE_BLUR_DATA } from '@common/const';
import { RemoveImageButton } from '@admin/ui';

import styles from './styles.module.scss';

type ImageCellProps = {
  imageId: string | number;
  imageName: string;
  deleteImage: (imageId: string | number) => void;
};

export const ImageCell = memo(
  ({ imageId, imageName, deleteImage }: ImageCellProps) => {
    const onClick = () => {
      deleteImage(imageId);
    };

    return (
      <figure className={styles.imageCellFigure}>
        <Image
          className={styles.imageCellPicture}
          src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${imageName}`}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA}
          alt={imageName}
          fill
          sizes="160px"
        />

        <RemoveImageButton className={styles.imageCellDelete} onClick={onClick} />
      </figure>
    );
  },
);
