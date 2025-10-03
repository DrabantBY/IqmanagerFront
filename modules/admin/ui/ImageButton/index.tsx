import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';

type ImageButtonProps = {
  id: string | number;
  change: (e: ChangeEvent<HTMLInputElement>, id: string | number) => void;
  multiple?: boolean;
};

export const ImageButton = ({ id, change, multiple }: ImageButtonProps) => {
  return (
    <Tooltip title="добавить фото" placement="left" arrow>
      <Fab size="small" color="info" component="label">
        <AddPhotoAlternateOutlinedIcon />
        <input
          type="file"
          accept="image/*"
          hidden
          multiple={multiple}
          onChange={(e) => change(e, id)}
        />
      </Fab>
    </Tooltip>
  );
};
