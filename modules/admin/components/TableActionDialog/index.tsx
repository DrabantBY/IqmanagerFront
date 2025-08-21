import type { FormEvent, ReactNode } from 'react';
import { useState, useCallback, memo } from 'react';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Box from '@mui/system/Box';
import Button from '@mui/material/Button';

type TableActionDialogPropsType = {
  title: string;
  openBtn: (value: () => void) => ReactNode;
  btnTitle: string;
  callback: (e: FormEvent<HTMLFormElement>) => void;
  postId?: string | number;
};

export const TableActionDialog = memo(
  ({
    title,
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
          <DialogTitle>{title}</DialogTitle>
          <DialogContent>
            <Box
              id="addPopularPost"
              component="form"
              onSubmit={submitForm}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                mt: 1,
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
            </Box>
          </DialogContent>
          <DialogActions>
            <Button
              type="submit"
              variant="contained"
              form="addPopularPost"
              size="small"
            >
              {btnTitle}
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    );
  },
);
