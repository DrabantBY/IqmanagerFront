import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import VideoCallOutlinedIcon from '@mui/icons-material/VideoCallOutlined';

type VideoButtonProps = {
  id: string | number;
  change: (e: ChangeEvent<HTMLInputElement>, id: string | number) => void;
  multiple?: boolean;
};

export const VideoButton = ({ id, change, multiple }: VideoButtonProps) => {
  return (
    <Tooltip title="добавить видео файл до 200MB" placement="left" arrow>
      <Fab size="small" color="info" component="label">
        <VideoCallOutlinedIcon />
        <input
          type="file"
          accept="video/*"
          hidden
          multiple={multiple}
          onChange={(e) => change(e, id)}
        />
      </Fab>
    </Tooltip>
  );
};
