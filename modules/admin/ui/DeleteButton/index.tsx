import { memo } from 'react';

import Fab from '@mui/material/Fab';
import DeleteIcon from '@mui/icons-material/Delete';

type DeleteButtonProps = {
  onClick: () => void;
};

export const DeleteButton = memo((props: DeleteButtonProps) => {
  return (
    <Fab size="small" color="error" aria-label="delete" {...props}>
      <DeleteIcon />
    </Fab>
  );
});
