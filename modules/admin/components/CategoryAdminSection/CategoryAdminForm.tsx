import type { FormEvent } from 'react';
import type { AdminTypes } from '@admin/types';

import { memo, useId } from 'react';

import Box from '@mui/system/Box';
import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

type CategoryAdminFormProps = {
  submitForm: (e: FormEvent<HTMLFormElement>) => void;
  closeDialog: () => void;
  submitLabel: string;
  initialValues?: AdminTypes.Category;
};

export const CategoryAdminForm = memo(
  ({
    submitForm,
    submitLabel,
    closeDialog,
    initialValues,
  }: CategoryAdminFormProps) => {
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
              label="сео заголовок"
              name="metaTitle"
              defaultValue={initialValues?.metaTitle ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
            />

            <TextField
              type="text"
              inputMode="text"
              label="сео описание"
              name="metaDescription"
              defaultValue={initialValues?.metaDescription ?? ''}
              required
              fullWidth
              size="small"
              variant="outlined"
            />

            <Stack direction="row" spacing="2" justifyContent="space-between">
              <FormControlLabel
                control={
                  <Switch defaultChecked={initialValues?.itsEnd ?? true} />
                }
                label="конечная"
                name="itsEnd"
              />

              <FormControlLabel
                control={
                  <Switch defaultChecked={initialValues?.hidden ?? true} />
                }
                label="скрытая"
                name="hidden"
              />
            </Stack>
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
