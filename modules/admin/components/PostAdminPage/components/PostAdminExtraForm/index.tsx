import type { FormEvent } from 'react';
import type { PostType } from '@common/types';

import dynamic from 'next/dynamic';

import { memo } from 'react';

import { AdminDialog } from '@admin/ui';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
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
  extraList: PostType.Extra[];
  submitExtraForm: (
    e: FormEvent<HTMLFormElement>,
    value: string | number,
  ) => void;
  submitRateForm: (
    e: FormEvent<HTMLFormElement>,
    value: string | number,
  ) => void;
};

export const PostAdminExtraForm = memo(
  ({ postId, extraList, ...submitForms }: PostAdminExtraFormProps) => {
    return (
      <AdminDialog
        title="Cписок тарифов"
        openBtn={(openDialog) => (
          <Tooltip title="cписок тарифов" placement="left" arrow>
            <Fab size="small" color="secondary" onClick={openDialog}>
              <CurrencyExchangeOutlinedIcon />
            </Fab>
          </Tooltip>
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
