import { memo } from 'react';

import { Picture } from '@common/ui';
import { RemoveImageButton } from '@admin/ui';

import styles from './styles.module.scss';

type ImageCellProps = {
  id: string | number;
  imageId?: string | number;
  imageName: string;
  deleteImage?: (id: string | number, imageId?: string | number) => void;
};

export const ImageCell = memo(
  ({ id, imageId, imageName, deleteImage }: ImageCellProps) => {
    return (
      <Picture
        classFigure={styles.imageCellFigure}
        classImage={styles.imageCellPicture}
        src={imageName}
        sizes="160px"
      >
        <RemoveImageButton
          className={styles.imageCellDelete}
          onClick={deleteImage ? () => deleteImage(id, imageId) : undefined}
        />
      </Picture>
    );
  },
);
