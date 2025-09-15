import { memo } from 'react';

import Fab from '@mui/material/Fab';
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';

type TreeButtonProps = {
  disabled?: boolean;
  onClick: () => void;
};

export const TreeButton = memo((props: TreeButtonProps) => {
  return (
    <Fab size="small" color="success" {...props}>
      <AccountTreeOutlinedIcon />
    </Fab>
  );
});
