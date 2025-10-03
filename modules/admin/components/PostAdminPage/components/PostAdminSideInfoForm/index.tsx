import dynamic from 'next/dynamic';
import { Fragment, memo } from 'react';

import { AdminDialog } from '@admin/ui';

import { usePostAdminSideInfoState } from '../../hooks';

import Fab from '@mui/material/Fab';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import DialogContent from '@mui/material/DialogContent';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const LazySideInfoForm = dynamic(
  () =>
    import('./PostAdminSideInfoItem').then(
      ({ PostAdminSideInfoItem }) => PostAdminSideInfoItem,
    ),
  { ssr: false },
);

type PostAdminSideInfoFormProps = {
  postId: number;
};

export const PostAdminSideInfoForm = memo(
  ({ postId }: PostAdminSideInfoFormProps) => {
    const {
      sideInfo,
      insertSideInfo,
      upsertSideInfo,
      deleteSideInfo,
      fetchSideInfoOnClick,
    } = usePostAdminSideInfoState(postId);

    return (
      <AdminDialog
        title="Дополнительные сведения"
        openBtn={(openDialog) => (
          <Tooltip title="заметки" placement="left" arrow>
            <Fab
              size="small"
              color="secondary"
              onClick={() => {
                fetchSideInfoOnClick();
                openDialog();
              }}
            >
              <InfoOutlinedIcon />
            </Fab>
          </Tooltip>
        )}
      >
        {(_) => (
          <>
            <DialogContent>
              <LazySideInfoForm
                postId={postId}
                submitForm={insertSideInfo}
                removeForm={deleteSideInfo}
              />

              {sideInfo.map((item) => (
                <Fragment key={item.id}>
                  <Divider sx={{ my: 2 }} color="black" />
                  <LazySideInfoForm
                    postId={postId}
                    sideInfo={item}
                    submitForm={upsertSideInfo}
                    removeForm={deleteSideInfo}
                  />
                </Fragment>
              ))}
            </DialogContent>
          </>
        )}
      </AdminDialog>
    );
  },
);
