import type { FormEvent, ReactNode } from 'react';
import type { AdminBannerType } from '../types';

import { memo, useId } from 'react';

import { AdminCheckbox, AdminDialog } from '@admin/ui';

import Box from '@mui/system/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

type BannerAdminFormProps = {
  title: string;
  children: (fn: () => void) => ReactNode;
  submitForm: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  submitLabel: string;
  initialValues?: AdminBannerType.Data;
};

export const BannerAdminForm = memo(
  ({
    title,
    children,
    submitForm,
    submitLabel,
    initialValues,
  }: BannerAdminFormProps) => {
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
                    label="bannerId"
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
                  type="text"
                  inputMode="text"
                  label="текст баннера"
                  name="title"
                  fullWidth
                  size="small"
                  variant="outlined"
                  multiline
                  rows="3"
                  defaultValue={initialValues?.title ?? ''}
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="слоган баннера"
                  name="tagline"
                  fullWidth
                  size="small"
                  variant="outlined"
                  multiline
                  rows="2"
                  defaultValue={initialValues?.tagline ?? ''}
                />

                <TextField
                  type="number"
                  inputMode="numeric"
                  label="порядковый номер"
                  name="serialNumber"
                  fullWidth
                  size="small"
                  variant="outlined"
                  defaultValue={initialValues?.serialNumber ?? ''}
                />

                <Grid container columns={5} spacing={1}>
                  <Grid size={3}>
                    <AdminCheckbox
                      label="наличие ссылки"
                      name="linkPresence"
                      defaultChecked={initialValues?.linkPresence ?? true}
                    />
                  </Grid>
                  <Grid size={2}>
                    <AdminCheckbox
                      label="отображен"
                      name="bannerVisible"
                      defaultChecked={initialValues?.bannerVisible ?? true}
                    />
                  </Grid>
                </Grid>

                <TextField
                  type="text"
                  inputMode="text"
                  label="адрес ссылки"
                  name="linkAddress"
                  fullWidth
                  size="small"
                  variant="outlined"
                  defaultValue={initialValues?.linkAddress ?? ''}
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="текст ссылки"
                  name="linkInscription"
                  fullWidth
                  size="small"
                  variant="outlined"
                  defaultValue={initialValues?.linkInscription ?? ''}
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
