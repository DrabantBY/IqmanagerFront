import { memo } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';

type LikeButtonProps = {
  like?: boolean;
  id: string | number;
  change: (id: string | number) => void;
};

export const LikeButton = memo(({ like, id, change }: LikeButtonProps) => {
  return (
    <Tooltip
      title={like ? 'не рекомендовать' : 'рекомендовать'}
      placement="left"
      arrow
    >
      <Fab
        size="small"
        color={like ? 'success' : 'default'}
        onClick={() => change(id)}
      >
        <ThumbUpOutlinedIcon />
      </Fab>
    </Tooltip>
  );
});
