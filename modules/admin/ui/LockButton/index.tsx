import { memo } from 'react';

import Fab from '@mui/material/Fab';
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import LockOpenIcon from '@mui/icons-material/LockOpen';

type LockButtonProps = {
  blocked?: boolean;
  onClick: () => void;
};

export const LockButton = memo(({ blocked, ...other }: LockButtonProps) => {
  return (
    <Fab size="small" color={blocked ? 'error' : 'success'} {...other}>
      {blocked ? <LockOutlineIcon /> : <LockOpenIcon />}
    </Fab>
  );
});
