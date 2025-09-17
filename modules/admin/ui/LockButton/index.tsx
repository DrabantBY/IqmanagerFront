import { memo } from 'react';

import Fab from '@mui/material/Fab';
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import LockOpenIcon from '@mui/icons-material/LockOpen';

type LockButtonProps = {
  blocked?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const LockButton = memo(({ blocked, id, change }: LockButtonProps) => {
  return (
    <Fab
      size="small"
      color={blocked ? 'error' : 'success'}
      onClick={() => change(id)}
    >
      {blocked ? <LockOutlineIcon /> : <LockOpenIcon />}
    </Fab>
  );
});
