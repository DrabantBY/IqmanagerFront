import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import ImageIcon from '@mui/icons-material/Image';

type ImageButtonProps = {
  onChange: (value: ChangeEvent<HTMLInputElement>) => void;
};

export const ImageButton = (props: ImageButtonProps) => {
  return (
    <Fab size="small" color="info" aria-label="add image" component="label">
      <ImageIcon />
      <input type="file" accept="image/*" hidden {...props} />
    </Fab>
  );
};
