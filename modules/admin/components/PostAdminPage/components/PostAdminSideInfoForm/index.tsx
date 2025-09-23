import { memo } from 'react';

import { usePostAdminSideInfoState } from '../../hooks';

import { AdminDialog } from '@admin/ui';
import Fab from '@mui/material/Fab';
import DialogContent from '@mui/material/DialogContent';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

type PostAdminSideInfoFormProps = {
  postId: number;
};

export const PostAdminSideInfoForm = memo(
  ({ postId }: PostAdminSideInfoFormProps) => {
    const { sideInfo, fetchSideInfoOnClick } =
      usePostAdminSideInfoState(postId);
    console.log(sideInfo);

    return (
      <AdminDialog
        title="Дополнительные сведения"
        openBtn={(openDialog) => (
          <Fab
            size="small"
            color="primary"
            onClick={() => {
              fetchSideInfoOnClick();
              openDialog();
            }}
          >
            <InfoOutlinedIcon />
          </Fab>
        )}
        // actionBtn={<DocsButton id={postId} multiple change={action} />}
      >
        {(_) => (
          <>
            <DialogContent></DialogContent>
          </>
        )}
      </AdminDialog>
    );
  },
);
