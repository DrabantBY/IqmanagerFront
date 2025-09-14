import { memo } from 'react';

import Fab from '@mui/material/Fab';
import PercentIcon from '@mui/icons-material/Percent';

type PercentButtonProps = {
  lowPrice?: boolean;
  onClick: () => void;
};

export const PercentButton = memo(
  ({ lowPrice, ...other }: PercentButtonProps) => {
    return (
      <Fab size="small" color={lowPrice ? 'success' : 'default'} {...other}>
        <PercentIcon />
      </Fab>
    );
  },
);
