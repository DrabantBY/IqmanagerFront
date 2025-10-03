import type { ChangeEvent } from 'react';
import type { AdminPostType } from '../types';

import { memo } from 'react';

import { AdminDialog, ImageButton, ImageCell } from '@admin/ui';

import Fab from '@mui/material/Fab';
import Grid from '@mui/material/Grid';
import Tooltip from '@mui/material/Tooltip';
import DialogContent from '@mui/material/DialogContent';
import CollectionsOutlinedIcon from '@mui/icons-material/CollectionsOutlined';

type PostAdminImgListProps = {
  postId: string | number;
  list: AdminPostType.ImageData[];
  action: (
    e: ChangeEvent<HTMLInputElement>,
    id: string | number,
  ) => Promise<void>;
  remove: (postId: string | number, imageId: string | number) => Promise<void>;
};

export const PostAdminImgList = memo(
  ({ postId, list, action, remove }: PostAdminImgListProps) => {
    return (
      <AdminDialog
        title="Список изображений"
        openBtn={(openDialog) => (
          <Tooltip title="фотогалерея" placement="left" arrow>
            <Fab size="small" color="primary" onClick={openDialog}>
              <CollectionsOutlinedIcon />
            </Fab>
          </Tooltip>
        )}
        actionBtn={<ImageButton multiple id={postId} change={action} />}
      >
        {(_) => (
          <>
            <DialogContent>
              <Grid container columns={3} spacing={1}>
                {list.map(({ id, path }) => (
                  <Grid size={1} key={id}>
                    <ImageCell
                      id={postId}
                      imageId={id}
                      imageName={path}
                      deleteImage={remove}
                    />
                  </Grid>
                ))}
              </Grid>
            </DialogContent>
          </>
        )}
      </AdminDialog>
    );
  },
);
