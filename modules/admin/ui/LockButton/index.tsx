import { memo } from 'react';

import Fab from '@mui/material/Fab';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';

type DeleteButtonProps = {
  blocked?: boolean;
  onClick: () => void;
};

export const LockButton = memo(({ blocked, ...other }: DeleteButtonProps) => {
  return (
    <Fab
      size="small"
      color={blocked ? 'warning' : 'success'}
      aria-label="block"
      {...other}
    >
      {blocked ? <LockIcon /> : <LockOpenIcon />}
    </Fab>
  );
});
