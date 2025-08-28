import { memo } from 'react';

import Fab from '@mui/material/Fab';
import HideImageIcon from '@mui/icons-material/HideImage';

type CloseButtonProps = {
  className?: string;
  onClick: () => void;
};

export const RemoveImageButton = memo((props: CloseButtonProps) => {
  return (
    <Fab size='small' color="warning" aria-label="delete" {...props}  >
      <HideImageIcon />
    </Fab>
  );
});
