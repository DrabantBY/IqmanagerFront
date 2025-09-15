import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';

type ImageButtonProps = {
  onChange: (value: ChangeEvent<HTMLInputElement>) => void;
};

export const ImageButton = (props: ImageButtonProps) => {
  return (
    <Fab size="small" color="info" component="label">
      <ImageOutlinedIcon />
      <input type="file" accept="image/*" hidden {...props} />
    </Fab>
  );
};
