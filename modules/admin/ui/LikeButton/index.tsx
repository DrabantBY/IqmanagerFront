import { memo } from 'react';

import Fab from '@mui/material/Fab';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';

type LikeButtonProps = {
  like?: boolean;
  onClick: () => void;
};

export const LikeButton = memo(({ like, ...other }: LikeButtonProps) => {
  return (
    <Fab size="small" color={like ? 'success' : 'default'} {...other}>
      <ThumbUpOutlinedIcon />
    </Fab>
  );
});
