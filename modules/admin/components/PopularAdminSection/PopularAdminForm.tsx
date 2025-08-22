import type { FormEvent } from 'react';
import type { AdminTypes } from '@admin/types';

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
  initialValues?: AdminTypes.PopularPost;
};

export const PopularAdminForm = memo(
  ({
    submitForm,
    submitLabel,
    closeDialog,
    initialValues,
  }: PopularAdminFormProps) => {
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
              defaultValue={initialValues?.id ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
              focused={!initialValues?.id}
              slotProps={{ input: { readOnly: Boolean(initialValues?.id) } }}
            />

            <TextField
              type="number"
              inputMode="numeric"
              label="порядковый номер"
              name="serialNumber"
              defaultValue={initialValues?.serialNumber ?? ''}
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
