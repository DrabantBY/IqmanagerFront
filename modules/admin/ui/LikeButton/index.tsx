import { memo } from 'react';

import Fab from '@mui/material/Fab';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';

type LikeButtonProps = {
  like?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const LikeButton = memo(({ like, id, change }: LikeButtonProps) => {
  return (
    <Fab
      size="small"
      color={like ? 'success' : 'default'}
      onClick={() => change(id)}
    >
      <ThumbUpOutlinedIcon />
    </Fab>
  );
});
