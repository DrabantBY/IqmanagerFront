import { memo } from 'react';

import Fab from '@mui/material/Fab';
import StarOutlineRoundedIcon from '@mui/icons-material/StarOutlineRounded';

type StarButtonProps = {
  star?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const StarButton = memo(({ star, id, change }: StarButtonProps) => {
  return (
    <Fab
      size="small"
      color={star ? 'warning' : 'default'}
      onClick={() => change(id)}
    >
      <StarOutlineRoundedIcon />
    </Fab>
  );
});
