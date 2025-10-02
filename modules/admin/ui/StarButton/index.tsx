import { memo } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import StarOutlineRoundedIcon from '@mui/icons-material/StarOutlineRounded';

type StarButtonProps = {
  star?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const StarButton = memo(({ star, id, change }: StarButtonProps) => {
  return (
    <Tooltip
      title={star ? 'убрать звезду' : 'добавить звезду'}
      placement="left"
      arrow
    >
      <Fab
        size="small"
        color={star ? 'warning' : 'default'}
        onClick={() => change(id)}
      >
        <StarOutlineRoundedIcon />
      </Fab>
    </Tooltip>
  );
});
