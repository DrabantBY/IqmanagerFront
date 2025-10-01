import type { AdminPostType } from '../../types';

import dynamic from 'next/dynamic';

import { type FormEvent, memo } from 'react';

import { AdminDialog } from '@admin/ui';

import Fab from '@mui/material/Fab';
import DialogContent from '@mui/material/DialogContent';
import CurrencyExchangeOutlinedIcon from '@mui/icons-material/CurrencyExchangeOutlined';

const LazyExtraForm = dynamic(
  () =>
    import('./PostAdminExtraItem').then(
      ({ PostAdminExtraItem }) => PostAdminExtraItem,
    ),
  { ssr: false },
);

type PostAdminExtraFormProps = {
  postId: number;
  extraList: AdminPostType.Extra[];
  submitExtraForm: (
    e: FormEvent<HTMLFormElement>,
    postId: string | number,
  ) => void;
  submitRateForm: (
    e: FormEvent<HTMLFormElement>,
    postId: string | number,
  ) => void;
};

export const PostAdminExtraForm = memo(
  ({ postId, extraList, ...submitForms }: PostAdminExtraFormProps) => {
    // const {
    //   sideInfo,
    //   insertSideInfo,
    //   upsertSideInfo,
    //   deleteSideInfo,
    //   fetchSideInfoOnClick,
    // } = usePostAdminSideInfoState(postId);

    return (
      <AdminDialog
        title="Cписок тарифов"
        openBtn={(openDialog) => (
          <Fab size="small" color="secondary" onClick={openDialog}>
            <CurrencyExchangeOutlinedIcon />
          </Fab>
        )}
      >
        {(_) => (
          <>
            <DialogContent>
              {extraList.map((item) => (
                <LazyExtraForm
                  key={item.id}
                  postId={postId}
                  extraItem={item}
                  {...submitForms}
                />
              ))}
            </DialogContent>
          </>
        )}
      </AdminDialog>
    );
  },
);
