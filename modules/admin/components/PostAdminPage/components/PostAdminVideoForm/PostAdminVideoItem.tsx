import Link from 'next/link';
import { memo } from 'react';

import Paper from '@mui/material/Paper';
import Tooltip from '@mui/material/Tooltip';
import ListItem from '@mui/material/ListItem';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';

type PostAdminVideoItemProps = {
  postId: string | number;
  path: string;
  videoId: string | number;
  remove: (videoId: string | number, postId: string | number) => void;
};

export const PostAdminVideoItem = memo(
  ({ postId, videoId, path, remove }: PostAdminVideoItemProps) => {
    return (
      <ListItem
        component={Paper}
        sx={{ mb: 2 }}
        secondaryAction={
          <Tooltip title="удалить видео" placement="bottom" arrow>
            <IconButton onClick={() => remove(videoId, postId)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        }
      >
        <Tooltip
          title="открыть видео в новом окне браузера"
          placement="bottom"
          arrow
        >
          <ListItemButton component={Link} href={path} target="_blank">
            <ListItemIcon>
              <VideocamOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={path} />
          </ListItemButton>
        </Tooltip>
      </ListItem>
    );
  },
);
