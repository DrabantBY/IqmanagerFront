import { memo } from 'react';

import IconButton from '@mui/material/IconButton';
import CancelIcon from '@mui/icons-material/Cancel';

type CloseButtonProps = {
  className?: string;
  onClick: () => void;
};

export const CloseButton = memo((props: CloseButtonProps) => {
  return (
    <IconButton {...props} aria-label="delete" color="error">
      <CancelIcon />
    </IconButton>
  );
});
