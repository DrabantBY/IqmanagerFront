import { memo } from 'react';

import EditIcon from '@mui/icons-material/Edit';
import Fab from '@mui/material/Fab';

type EditButtonProps = {
  onClick: () => void;
};

export const EditButton = memo((props: EditButtonProps) => {
  return (
    <Fab size='small' color="secondary" aria-label="edit"  {...props}>
      <EditIcon />
    </Fab>
  );
});
