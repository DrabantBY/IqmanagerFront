import { memo } from 'react';

import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';

type AddButtonProps = {
  onClick: () => void;
};

export const AddButton = memo((props: AddButtonProps) => {
  return (
    <Fab variant="extended" color="primary" {...props}>
      <AddIcon sx={{ mr: 1 }} />
      Добавить
    </Fab>
  );
});
