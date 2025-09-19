import type { FormEvent, ReactNode } from 'react';
import type { AdminPopularType } from '../types';

import { memo, useId } from 'react';

import { AdminDialog } from '@admin/ui';

import Box from '@mui/system/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

type PopularAdminFormProps = {
  children: (fn: () => void) => ReactNode;
  title: string;
  submitForm: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  submitLabel: string;
  initialValues?: AdminPopularType.Data;
};

export const PopularAdminForm = memo(
  ({
    children,
    title,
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
                  slotProps={{
                    input: { readOnly: Boolean(initialValues?.id) },
                  }}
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
