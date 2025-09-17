import { FormEvent } from 'react';

import { memo } from 'react';

import { POST_STATUS_LIST } from '../const';
import Box from '@mui/system/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import ButtonGroup from '@mui/material/ButtonGroup';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';

type PostAdminFilterFormProps = {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
};

export const PostAdminFilterForm = memo(
  ({ onSubmit, onReset }: PostAdminFilterFormProps) => {
    return (
      <Paper sx={{ p: 2 }}>
        <Box component="form" onSubmit={onSubmit}>
          <Grid container spacing={2} columns={7}>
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
              <FormControl size="small" fullWidth>
                <InputLabel id="posts-status-label">статус</InputLabel>
                <Select
                  labelId="posts-status-label"
                  label="статус"
                  name="status"
                >
                  <MenuItem value="">Не выбрано</MenuItem>
                  {POST_STATUS_LIST.map(({ value, label }) => (
                    <MenuItem key={value} value={value}>
                      {label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={1}>
              <Paper sx={{ px: 1 }}>
                <FormControlLabel
                  control={<Checkbox />}
                  label="заблокирован"
                  name="blocked"
                />
              </Paper>
            </Grid>

            <Grid size={1}>
              <Paper sx={{ px: 1 }}>
                <FormControlLabel
                  control={<Checkbox />}
                  label="есть договор"
                  name="contract"
                  sx={{ gap: 0 }}
                />
              </Paper>
            </Grid>

            <Grid size={1}>
              <ButtonGroup variant="contained" fullWidth size="large">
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
