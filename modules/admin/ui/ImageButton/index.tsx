import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import CollectionsOutlinedIcon from '@mui/icons-material/CollectionsOutlined';
import type { Placement } from '@popperjs/core';

type ImageButtonProps = {
  id?: string | number;
  change?: (e: ChangeEvent<HTMLInputElement>, id: string | number) => void;
  multiple?: boolean;
  tooltipTitle?: string;
  tooltipPlacement?: Placement;
  name?: string;
};

export const ImageButton = ({
  id,
  change,
  name,
  multiple,
  tooltipTitle = 'добавить фото',
  tooltipPlacement = 'left',
}: ImageButtonProps) => {
  return (
    <Tooltip title={tooltipTitle} placement={tooltipPlacement} arrow>
      <Fab size="small" color="info" component="label">
        {multiple ? (
          <CollectionsOutlinedIcon />
        ) : (
          <AddPhotoAlternateOutlinedIcon />
        )}
        <input
          type="file"
          name={name}
          accept="image/*"
          hidden
          multiple={multiple}
          onChange={change && id ? (e) => change(e, id) : undefined}
        />
      </Fab>
    </Tooltip>
  );
};
