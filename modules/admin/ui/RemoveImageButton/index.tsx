import { memo } from 'react';

import Fab from '@mui/material/Fab';
import HideImageOutlinedIcon from '@mui/icons-material/HideImageOutlined';

type CloseButtonProps = {
  className?: string;
  onClick: () => void;
};

export const RemoveImageButton = memo((props: CloseButtonProps) => {
  return (
    <Fab size="small" color="warning" {...props}>
      <HideImageOutlinedIcon />
    </Fab>
  );
});
