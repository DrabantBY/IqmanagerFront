import type { ChangeEvent } from 'react';
import type { AdminPostType } from '../../types';

import { memo } from 'react';

import { AdminDialog, DocsButton } from '@admin/ui';

import { PostAdminDocItem } from './PostAdminDocItem';

import Fab from '@mui/material/Fab';
import List from '@mui/material/List';
import Tooltip from '@mui/material/Tooltip';
import DialogContent from '@mui/material/DialogContent';
import DifferenceOutlinedIcon from '@mui/icons-material/DifferenceOutlined';

type PostAdminDocListProps = {
  postId: string | number;
  list: AdminPostType.DocumentData[];
  action: (
    e: ChangeEvent<HTMLInputElement>,
    id: string | number,
  ) => Promise<void>;
  remove: (postId: string | number, docId: string | number) => Promise<void>;
};

export const PostAdminDocList = memo(
  ({ postId, list, action, remove }: PostAdminDocListProps) => {
    return (
      <AdminDialog
        title="Список документов"
        openBtn={(openDialog) => (
          <Tooltip title="cписок документов" placement="left" arrow>
            <Fab size="small" color="primary" onClick={openDialog}>
              <DifferenceOutlinedIcon />
            </Fab>
          </Tooltip>
        )}
        actionBtn={<DocsButton id={postId} multiple change={action} />}
      >
        {(_) => (
          <>
            <DialogContent>
              <List dense>
                {list.map(({ id, path }) => (
                  <PostAdminDocItem
                    key={id}
                    postId={postId}
                    docId={id}
                    path={path}
                    remove={remove}
                  />
                ))}
              </List>
            </DialogContent>
          </>
        )}
      </AdminDialog>
    );
  },
);
