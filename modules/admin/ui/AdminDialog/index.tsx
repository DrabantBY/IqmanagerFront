import type { ReactNode } from 'react';
import { useState, useCallback, memo } from 'react';

import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import DialogTitle from '@mui/material/DialogTitle';

type TableActionDialogPropsType = {
  children: (value: () => void) => ReactNode;
  title: string;
  openBtn: (value: () => void) => ReactNode;
  actionBtn?: ReactNode;
};

export const AdminDialog = memo(
  ({ children, title, openBtn, actionBtn }: TableActionDialogPropsType) => {
    const [open, setOpen] = useState(false);

    const openDialog = useCallback(() => {
      setOpen(true);
    }, []);

    const closeDialog = useCallback(() => {
      setOpen(false);
    }, []);

    return (
      <div>
        {openBtn(openDialog)}

        <Dialog onClose={closeDialog} open={open}>
          <DialogTitle>
            <Stack
              direction="row"
              gap={4}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              {title}
              {actionBtn}
            </Stack>
          </DialogTitle>
          <Divider />

          {children(closeDialog)}
        </Dialog>
      </div>
    );
  },
);
