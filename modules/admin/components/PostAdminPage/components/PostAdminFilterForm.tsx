import { memo } from 'react';

import { SELECT_BOOL_DATA } from '@admin/const';
import { AdminSelect } from '@admin/ui';

import { POST_FILTER_FORM_VALUE, POST_STATUS_LIST } from '../const';

import Box from '@mui/system/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import ButtonGroup from '@mui/material/ButtonGroup';
import { useFormik } from 'formik';
import { AdminPostType } from '@admin/components/PostAdminPage/types';

type PostAdminFilterFormProps = {
  onSubmit: (value: Partial<AdminPostType.Filters>) => void;
  onReset: () => void;
};

export const PostAdminFilterForm = memo((props: PostAdminFilterFormProps) => {
  const { values, handleChange, handleSubmit, handleReset, dirty } = useFormik<
    Partial<AdminPostType.Filters>
  >({
    initialValues: POST_FILTER_FORM_VALUE,
    ...props,
  });

  return (
    <Paper sx={{ p: 2 }}>
      <Box component="form" onSubmit={handleSubmit} onReset={handleReset}>
        <Grid container spacing={2} columns={{ sm: 3, md: 4, lg: 5 }}>
          <Grid size={1}>
            <TextField
              type="number"
              inputMode="numeric"
              label="ID"
              name="id"
              size="small"
              variant="outlined"
              fullWidth
              value={values.id}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <TextField
              type="text"
              inputMode="text"
              label="категория"
              name="category"
              size="small"
              variant="outlined"
              fullWidth
              value={values.category}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <TextField
              type="text"
              inputMode="text"
              label="исполнитель"
              name="performer"
              size="small"
              variant="outlined"
              fullWidth
              value={values.performer}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <TextField
              type="text"
              inputMode="text"
              label="телефон"
              name="phone"
              size="small"
              variant="outlined"
              fullWidth
              value={values.phone}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <TextField
              type="text"
              inputMode="text"
              label="страна"
              name="country"
              size="small"
              variant="outlined"
              fullWidth
              value={values.country}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <TextField
              type="text"
              inputMode="text"
              label="регион"
              name="region"
              size="small"
              variant="outlined"
              fullWidth
              value={values.region}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <AdminSelect
              label="статус"
              name="status"
              defaultValue=""
              options={POST_STATUS_LIST}
              disableNotSelected={false}
              value={values.status}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <AdminSelect
              label="блокировка"
              name="blocked"
              defaultValue=""
              options={SELECT_BOOL_DATA}
              disableNotSelected={false}
              value={values.blocked}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <AdminSelect
              label="договор"
              name="contract"
              defaultValue=""
              options={SELECT_BOOL_DATA}
              disableNotSelected={false}
              value={values.contract}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={1}>
            <ButtonGroup variant="contained" fullWidth disabled={!dirty}>
              <Button type="reset" variant="outlined">
                сбросить
              </Button>
              <Button type="submit">применить</Button>
            </ButtonGroup>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
});
