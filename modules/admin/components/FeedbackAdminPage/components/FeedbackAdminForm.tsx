import type { FormEvent, ReactNode } from 'react';
import type { AdminFeedbackType } from '../types';

import { memo, useId } from 'react';

import { AdminDialog } from '@admin/ui';

import Box from '@mui/system/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

type PopularAdminFormProps = {
  title: string;
  children: (value: () => void) => ReactNode;
  submitForm: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  submitLabel: string;
  initialValues?: AdminFeedbackType.Data;
};

export const FeedbackAdminForm = memo(
  ({
    title,
    children,
    submitForm,
    submitLabel,
    initialValues,
  }: PopularAdminFormProps) => {
    const formId = useId();

    return (
      <AdminDialog title={title} openBtn={(openDialog) => children(openDialog)}>
        {(closeDialog) => (
          <>
            <DialogContent>
              <Box
                id={formId}
                component="form"
                onSubmit={async (e) => {
                  await submitForm(e);
                  closeDialog();
                }}
                sx={{
                  minInlineSize: '350px',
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
                    slotProps={{
                      input: { readOnly: Boolean(initialValues.id) },
                    }}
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
                  rows="8"
                />
              </Box>
            </DialogContent>
            <Divider />
            <DialogActions>
              <Button
                type="submit"
                variant="contained"
                size="small"
                form={formId}
              >
                {submitLabel}
              </Button>
            </DialogActions>
          </>
        )}
      </AdminDialog>
    );
  },
);
