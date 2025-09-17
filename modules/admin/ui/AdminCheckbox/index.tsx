import { memo } from 'react';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

type AdminCheckboxProps = {
  label: string;
  name: string;
  defaultChecked?: boolean;
};

export const AdminCheckbox = memo(
  ({ defaultChecked, ...other }: AdminCheckboxProps) => {
    return (
      <Paper sx={{ px: 1 }}>
        <FormControlLabel
          control={<Checkbox defaultChecked={defaultChecked} />}
          {...other}
        />
      </Paper>
    );
  },
);
