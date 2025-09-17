import type { FormEvent } from 'react';
import type { AdminBannerType } from '../types';

import { memo, useId } from 'react';

import Box from '@mui/system/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import FormControlLabel from '@mui/material/FormControlLabel';

type BannerAdminFormProps = {
  submitForm: (e: FormEvent<HTMLFormElement>) => void;
  closeDialog: () => void;
  submitLabel: string;
  initialValues?: AdminBannerType.Data;
};

export const BannerAdminForm = memo(
  ({
    submitForm,
    submitLabel,
    closeDialog,
    initialValues,
  }: BannerAdminFormProps) => {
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
                slotProps={{ input: { readOnly: Boolean(initialValues.id) } }}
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

            <Stack direction="row" spacing="2" justifyContent="space-between">
              <FormControlLabel
                control={
                  <Switch
                    defaultChecked={initialValues?.linkPresence ?? true}
                  />
                }
                label="наличие ссылки"
                name="linkPresence"
              />

              <FormControlLabel
                control={
                  <Switch
                    defaultChecked={initialValues?.bannerVisible ?? true}
                  />
                }
                label="отображен"
                name="bannerVisible"
              />
            </Stack>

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
        <DialogActions>
          <Button type="submit" variant="contained" size="small" form={id}>
            {submitLabel}
          </Button>
        </DialogActions>
      </>
    );
  },
);
