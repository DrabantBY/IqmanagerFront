import { memo } from 'react';

import EditIcon from '@mui/icons-material/Edit';
import IconButton from '@mui/material/IconButton';

type EditButtonProps = {
  onClick: () => void;
};

export const EditButton = memo((props: EditButtonProps) => {
  return (
    <IconButton {...props} aria-label="edit" color="secondary">
      <EditIcon />
    </IconButton>
  );
});
