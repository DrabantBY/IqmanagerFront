import { memo } from 'react';

import Fab from '@mui/material/Fab';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

type DeleteButtonProps = {
  id: string | number;
  remove: (id: string | number) => void;
};

export const DeleteButton = memo(({ id, remove }: DeleteButtonProps) => {
  return (
    <Fab size="small" color="error" onClick={() => remove(id)}>
      <DeleteOutlineOutlinedIcon />
    </Fab>
  );
});
