import type { FormEvent, ReactNode } from 'react';
import { useState, useCallback } from 'react';

import Dialog from '@mui/material/Dialog';
import TextField from '@mui/material/TextField';
import Box from '@mui/system/Box';
import Button from '@mui/material/Button';

type TableActionDialogPropsType = {
  openBtn: (value: () => void) => ReactNode;
  btnTitle: string;
  callback: (e: FormEvent<HTMLFormElement>) => void;
  postId?: string | number;
};

export const TableActionDialog = ({
  openBtn,
  btnTitle,
  callback,
  postId,
}: TableActionDialogPropsType) => {
  const [open, setOpen] = useState(false);

  const openDialog = useCallback(() => {
    setOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    setOpen(false);
  }, []);

  const submitForm = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      callback(e);
      setOpen(false);
    },
    [callback],
  );

  return (
    <div>
      {openBtn(openDialog)}

      <Dialog onClose={closeDialog} open={open}>
        <Box
          component="form"
          onSubmit={submitForm}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            p: 3,
          }}
        >
          <TextField
            type="number"
            inputMode="numeric"
            label="postId"
            name="postId"
            value={postId}
            required
            fullWidth
            size="small"
            variant="outlined"
            sx={{ display: postId !== undefined ? 'none' : 'initial' }}
          />

          <TextField
            type="number"
            inputMode="numeric"
            label="serialNumber"
            name="serialNumber"
            required
            fullWidth
            size="small"
            variant="outlined"
          />

          <Button type="submit" variant="contained">
            {btnTitle}
          </Button>
        </Box>
      </Dialog>
    </div>
  );
};
