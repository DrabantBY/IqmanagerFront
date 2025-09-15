import { memo } from 'react';

import Fab from '@mui/material/Fab';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

type EditButtonProps = {
  onClick: () => void;
};

export const EditButton = memo((props: EditButtonProps) => {
  return (
    <Fab size="small" color="secondary" {...props}>
      <EditOutlinedIcon />
    </Fab>
  );
});
