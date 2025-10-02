import { memo } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import PercentIcon from '@mui/icons-material/Percent';

type PercentButtonProps = {
  lowPrice?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const PercentButton = memo(
  ({ lowPrice, id, change }: PercentButtonProps) => {
    return (
      <Tooltip
        title={lowPrice ? 'обычная цена' : 'низкая цена'}
        placement="left"
        arrow
      >
        <Fab
          size="small"
          color={lowPrice ? 'success' : 'default'}
          onClick={() => change(id)}
        >
          <PercentIcon />
        </Fab>
      </Tooltip>
    );
  },
);
