import { memo } from 'react';

import { Picture } from '@common/ui';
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
      <Picture
        classFigure={styles.imageCellFigure}
        classImage={styles.imageCellPicture}
        src={imageName}
        sizes="160px"
      >
        <RemoveImageButton
          className={styles.imageCellDelete}
          onClick={onClick}
        />
      </Picture>
    );
  },
);
