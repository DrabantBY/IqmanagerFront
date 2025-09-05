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
  initialValues?: AdminTypes.Feedback;
};

export const FeedbackAdminForm = memo(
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
            {initialValues ? (
              <TextField
                type="number"
                inputMode="numeric"
                label="id"
                name="id"
                value={initialValues.id}
                focused={!initialValues.id}
                fullWidth
                size="small"
                variant="outlined"
                slotProps={{ input: { readOnly: Boolean(initialValues.id) } }}
              />
            ) : null}

            <TextField
              type="number"
              inputMode="numeric"
              label="postId"
              name="postId"
              defaultValue={initialValues?.postId ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
              // focused={!initialValues?.id}
              // slotProps={{ input: { readOnly: Boolean(initialValues?.id) } }}
            />

            <TextField
              type="text"
              inputMode="text"
              label="автор"
              name="username"
              defaultValue={initialValues?.username ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
            />

            <TextField
              type="number"
              inputMode="numeric"
              label="рейтинг"
              name="stars"
              defaultValue={initialValues?.stars ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
            />

            <TextField
              type="text"
              inputMode="text"
              label="отзыв"
              name="text"
              defaultValue={initialValues?.text ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
              multiline
              rows="3"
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
