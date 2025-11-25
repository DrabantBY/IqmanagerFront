import type { CommonType } from '@common/types';

import { memo } from 'react';

import { AdminDialog, ImageCell } from '@admin/ui';

import Fab from '@mui/material/Fab';
import Grid from '@mui/material/Grid';
import Tooltip from '@mui/material/Tooltip';
import DialogContent from '@mui/material/DialogContent';
import CollectionsOutlinedIcon from '@mui/icons-material/CollectionsOutlined';

type ProjectAdminImgListProps = {
  projectId: string | number;
  list: CommonType.ProjectImage[];
  remove: (
    projectId: string | number,
    imageId: string | number,
  ) => Promise<void>;
};

export const ProjectAdminImgList = memo(
  ({ projectId, list, remove }: ProjectAdminImgListProps) => {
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
      >
        {(_) => (
          <>
            <DialogContent>
              <Grid
                container
                columns={3}
                spacing={1}
                sx={{ inlineSize: '300px' }}
              >
                {list.map(({ id, imagePath }) => (
                  <Grid size={1} key={id}>
                    <ImageCell
                      id={projectId}
                      imageId={id}
                      imageName={imagePath}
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
