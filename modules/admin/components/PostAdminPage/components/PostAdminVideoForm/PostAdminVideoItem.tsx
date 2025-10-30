import type { PostType } from '@common/types';

import { memo } from 'react';

import { IframePlayer } from '@common/components';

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
  video: PostType.VideoSet;
  remove: (videoId: string | number, postId: string | number) => void;
};

export const PostAdminVideoItem = memo(
  ({ postId, video, remove }: PostAdminVideoItemProps) => {
    return (
      <ListItem
        component={Paper}
        sx={{ mb: 2 }}
        secondaryAction={
          <Tooltip title="удалить видео" placement="bottom" arrow>
            <IconButton onClick={() => remove(video.id, postId)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        }
      >
        <IframePlayer video={video}>
          {(openModal) => (
            <Tooltip title="открыть видео по ссылке" placement="bottom" arrow>
              <ListItemButton onClick={openModal}>
                <ListItemIcon>
                  <VideocamOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary={video.path} />
              </ListItemButton>
            </Tooltip>
          )}
        </IframePlayer>
      </ListItem>
    );
  },
);
