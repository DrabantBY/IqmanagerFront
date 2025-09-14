import { memo } from 'react';

import Fab from '@mui/material/Fab';
import StarOutlineRoundedIcon from '@mui/icons-material/StarOutlineRounded';

type StarButtonProps = {
  star?: boolean;
  onClick: () => void;
};

export const StarButton = memo(({ star, ...other }: StarButtonProps) => {
  return (
    <Fab size="small" color={star ? 'warning' : 'default'} {...other}>
      <StarOutlineRoundedIcon />
    </Fab>
  );
});
