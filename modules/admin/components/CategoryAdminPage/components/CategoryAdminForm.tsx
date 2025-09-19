import type { FormEvent, ReactNode } from 'react';
import type { AdminCategoryType } from '../types';

import { memo, useId } from 'react';

import { AdminCheckbox, AdminDialog } from '@admin/ui';

import Box from '@mui/system/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

type CategoryAdminFormProps = {
  children: (fn: () => void) => ReactNode;
  title: string;
  submitForm: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  submitLabel: string;
  initialValues?: AdminCategoryType.Data;
};

export const CategoryAdminForm = memo(
  ({
    children,
    title,
    submitForm,
    submitLabel,
    initialValues,
  }: CategoryAdminFormProps) => {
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
                  label="idParent"
                  name="idParent"
                  defaultValue={initialValues?.idParent ?? ''}
                  required
                  fullWidth
                  size="small"
                  variant="outlined"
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

                <TextField
                  type="text"
                  inputMode="text"
                  label="название категории"
                  name="categoryNames"
                  defaultValue={initialValues?.categoryNames ?? ''}
                  required
                  fullWidth
                  size="small"
                  variant="outlined"
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="мета заголовок"
                  name="metaTitle"
                  defaultValue={initialValues?.metaTitle ?? ''}
                  fullWidth
                  size="small"
                  variant="outlined"
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="мета описание"
                  name="metaDescription"
                  defaultValue={initialValues?.metaDescription ?? ''}
                  fullWidth
                  size="small"
                  variant="outlined"
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="мета текст"
                  name="addition"
                  defaultValue={initialValues?.addition ?? ''}
                  fullWidth
                  size="small"
                  variant="outlined"
                  multiline
                  rows="5"
                />

                <Grid container columns={2} spacing={1}>
                  <Grid size={1}>
                    <AdminCheckbox
                      label="конечная"
                      name="itsEnd"
                      defaultChecked={initialValues?.itsEnd ?? true}
                    />
                  </Grid>
                  <Grid size={1}>
                    <AdminCheckbox
                      label="скрытая"
                      name="hidden"
                      defaultChecked={initialValues?.hidden ?? true}
                    />
                  </Grid>
                </Grid>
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
