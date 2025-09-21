import { memo, useState } from 'react';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

type AdminCheckboxProps = {
  label: string;
  name: string;
  defaultChecked?: boolean;
  value?: string | number;
};

export const AdminCheckbox = memo(
  ({ label, name, defaultChecked, value }: AdminCheckboxProps) => {
    const [checked, setChecked] = useState(defaultChecked);

    return (
      <Paper sx={{ px: 1 }}>
        <FormControlLabel
          label={label}
          name={name}
          control={
            <Checkbox
              value={value}
              checked={checked}
              onChange={(e) => setChecked(e.currentTarget.checked)}
            />
          }
        />
      </Paper>
    );
  },
);
