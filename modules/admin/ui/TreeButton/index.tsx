import { memo } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';

type TreeButtonProps = {
  disabled?: boolean;
  id: string | number;
  open: (id: string | number) => void;
};

export const TreeButton = memo(({ disabled, id, open }: TreeButtonProps) => {
  return (
    <Tooltip title="открыть подкатегории" placement="left" arrow>
      <Fab
        size="small"
        color="success"
        disabled={disabled}
        onClick={() => open(id)}
      >
        <AccountTreeOutlinedIcon />
      </Fab>
    </Tooltip>
  );
});
