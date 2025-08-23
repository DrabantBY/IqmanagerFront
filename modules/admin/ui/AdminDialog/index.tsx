import type { ReactNode } from 'react';
import { useState, useCallback, memo } from 'react';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';

type TableActionDialogPropsType = {
  children: (value: () => void) => ReactNode;
  title: string;
  openBtn: (value: () => void) => ReactNode;
};

export const AdminDialog = memo(
  ({ children, title, openBtn }: TableActionDialogPropsType) => {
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
          <DialogTitle>{title}</DialogTitle>
          {children(closeDialog)}
        </Dialog>
      </div>
    );
  },
);
