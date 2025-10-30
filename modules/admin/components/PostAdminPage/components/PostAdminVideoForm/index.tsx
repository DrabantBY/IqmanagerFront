import type { FormEvent } from 'react';
import type { PostType } from '@common/types';

import { useId, memo } from 'react';

import { AdminDialog, VideoButton } from '@admin/ui';

import { PostAdminVideoItem } from './PostAdminVideoItem';

import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import List from '@mui/material/List';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import VideoLibraryOutlinedIcon from '@mui/icons-material/VideoLibraryOutlined';

type PostAdminVideoListProps = {
  postId: string | number;
  list: PostType.VideoSet[];
  linkAction: (e: FormEvent<HTMLFormElement>, id: string | number) => void;
  fileAction: (e: FormEvent<HTMLInputElement>, id: string | number) => void;
  remove: (videoId: string | number, postId: string | number) => void;
};

export const PostAdminVideoForm = memo(
  ({
    postId,
    list,
    linkAction,
    fileAction,
    remove,
  }: PostAdminVideoListProps) => {
    const formId = useId();

    return (
      <AdminDialog
        title="Список видео"
        openBtn={(openDialog) => (
          <Tooltip title="видеогалерея" placement="left" arrow>
            <Fab size="small" color="primary" onClick={openDialog}>
              <VideoLibraryOutlinedIcon />
            </Fab>
          </Tooltip>
        )}
        actionBtn={<VideoButton id={postId} change={fileAction} />}
      >
        {(closeDialog) => (
          <>
            <DialogContent>
              <Box
                id={formId}
                component="form"
                onSubmit={(e) => {
                  linkAction(e, postId);
                  closeDialog();
                }}
                sx={{
                  minInlineSize: '350px',
                }}
              >
                <TextField
                  type="url"
                  inputMode="url"
                  label="ссылка на видео"
                  name="video"
                  fullWidth
                  size="small"
                  variant="outlined"
                  required
                />
              </Box>

              <List dense>
                {list.map((video) => (
                  <PostAdminVideoItem
                    key={video.id}
                    postId={postId}
                    video={video}
                    remove={remove}
                  />
                ))}
              </List>
            </DialogContent>
            <Divider />
            <DialogActions>
              <Button
                type="submit"
                variant="contained"
                size="small"
                form={formId}
              >
                добавить
              </Button>
            </DialogActions>
          </>
        )}
      </AdminDialog>
    );
  },
);
