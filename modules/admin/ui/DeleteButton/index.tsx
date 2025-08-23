import { memo } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

type DeleteButtonProps = {
  onClick: () => void;
};

export const DeleteButton = memo((props: DeleteButtonProps) => {
  return (
    <IconButton {...props} aria-label="delete" color="error">
      <DeleteIcon />
    </IconButton>
  );
});
