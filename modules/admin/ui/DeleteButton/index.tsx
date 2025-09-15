import { memo } from 'react';

import Fab from '@mui/material/Fab';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';

type DeleteButtonProps = {
  onClick: () => void;
};

export const DeleteButton = memo((props: DeleteButtonProps) => {
  return (
    <Fab size="small" color="error" {...props}>
      <DeleteForeverOutlinedIcon />
    </Fab>
  );
});
