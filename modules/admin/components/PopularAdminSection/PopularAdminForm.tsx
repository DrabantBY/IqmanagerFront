import type { FormEvent } from 'react';

import { memo, useId } from 'react';

import Box from '@mui/system/Box';
import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

type PopularAdminFormProps = {
  submitForm: (e: FormEvent<HTMLFormElement>) => void;
  closeDialog: () => void;
  submitLabel: string;
  postId?: string | number;
};

export const PopularAdminForm = memo(
  ({ submitForm, postId, submitLabel, closeDialog }: PopularAdminFormProps) => {
    const id = useId();

    return (
      <>
        <DialogContent>
          <Box
            id={id}
            component="form"
            onSubmit={(e) => {
              submitForm(e);
              closeDialog();
            }}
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
              focused={!postId}
              slotProps={{ input: { readOnly: Boolean(postId) } }}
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
          <Button type="submit" variant="contained" size="small" form={id}>
            {submitLabel}
          </Button>
        </DialogActions>
      </>
    );
  },
);
