import { memo } from 'react';

import Fab from '@mui/material/Fab';
import PercentIcon from '@mui/icons-material/Percent';

type PercentButtonProps = {
  lowPrice?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const PercentButton = memo(
  ({ lowPrice, id, change }: PercentButtonProps) => {
    return (
      <Fab
        size="small"
        color={lowPrice ? 'success' : 'default'}
        onClick={() => change(id)}
      >
        <PercentIcon />
      </Fab>
    );
  },
);
