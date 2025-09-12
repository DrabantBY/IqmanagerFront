import { memo } from 'react';

import Fab from '@mui/material/Fab';
import AccountTreeIcon from '@mui/icons-material/AccountTree';

type TreeButtonProps = {
  disabled?: boolean;
  onClick: () => void;
};

export const TreeButton = memo((props: TreeButtonProps) => {
  return (
    <Fab size="small" color="success" aria-label="edit" {...props}>
      <AccountTreeIcon />
    </Fab>
  );
});
