import { memo } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import HideImageOutlinedIcon from '@mui/icons-material/HideImageOutlined';

type CloseButtonProps = {
  className?: string;
  onClick?: () => void;
};

export const RemoveImageButton = memo((props: CloseButtonProps) => {
  return (
    <Tooltip title="удалить фото" placement="bottom" arrow>
      <Fab size="small" color="warning" {...props}>
        <HideImageOutlinedIcon />
      </Fab>
    </Tooltip>
  );
});
