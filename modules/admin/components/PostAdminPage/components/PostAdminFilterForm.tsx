import type { FormEvent } from 'react';

import { memo } from 'react';

import { SELECT_BOOL_DATA } from '@admin/const';
import { AdminSelect } from '@admin/ui';

import { POST_STATUS_LIST } from '../const';

import Box from '@mui/system/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import ButtonGroup from '@mui/material/ButtonGroup';

type PostAdminFilterFormProps = {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
};

export const PostAdminFilterForm = memo(
  ({ onSubmit, onReset }: PostAdminFilterFormProps) => {
    return (
      <Paper sx={{ p: 2 }}>
        <Box component="form" onSubmit={onSubmit}>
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
              />
            </Grid>

            <Grid size={1}>
              <AdminSelect
                label="статус"
                name="status"
                defaultValue=""
                options={POST_STATUS_LIST}
              />
            </Grid>

            <Grid size={1}>
              <AdminSelect
                label="блокировка"
                name="blocked"
                defaultValue=""
                options={SELECT_BOOL_DATA}
                disableNotSelected={false}
              />
            </Grid>

            <Grid size={1}>
              <AdminSelect
                label="договор"
                name="contract"
                defaultValue=""
                options={SELECT_BOOL_DATA}
                disableNotSelected={false}
              />
            </Grid>

            <Grid size={1}>
              <ButtonGroup variant="contained" fullWidth>
                <Button type="button" variant="outlined" onClick={onReset}>
                  сбросить
                </Button>
                <Button type="submit">применить</Button>
              </ButtonGroup>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    );
  },
);
