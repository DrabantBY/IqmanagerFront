import type { FormEvent, ReactNode } from 'react';
import type { AdminProjectType } from '../types';

import { memo, useId } from 'react';

import { AdminDialog, ImageButton } from '@admin/ui';

import Box from '@mui/system/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

type ProjectAdminFormProps = {
  title: string;
  children: (fn: () => void) => ReactNode;
  submitForm: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  submitLabel: string;
  initialValues?: AdminProjectType.Data;
};

export const ProjectAdminForm = memo(
  ({
    title,
    children,
    submitForm,
    submitLabel,
    initialValues,
  }: ProjectAdminFormProps) => {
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
                <TextField
                  type="text"
                  inputMode="text"
                  label="название"
                  name="projectName"
                  fullWidth
                  size="small"
                  variant="outlined"
                  defaultValue={initialValues?.projectName ?? ''}
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="описание"
                  name="description"
                  fullWidth
                  size="small"
                  variant="outlined"
                  multiline
                  rows="7"
                  defaultValue={initialValues?.description ?? ''}
                />
                <Stack direction="row" spacing={1}>
                  <ImageButton
                    name="mainPhoto"
                    tooltipTitle="добавить основное фото"
                    tooltipPlacement="bottom"
                  />
                  <ImageButton
                    name="photos"
                    tooltipTitle="добавить остальные фото"
                    tooltipPlacement="bottom"
                    multiple
                  />
                </Stack>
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
