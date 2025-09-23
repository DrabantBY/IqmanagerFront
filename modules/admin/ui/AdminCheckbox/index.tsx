import type { ChangeEvent } from 'react';

import { memo, useState } from 'react';

import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

type AdminCheckboxProps = {
  label: string;
  name: string;
  defaultChecked?: boolean;
  value?: string | number;
  handleChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const AdminCheckbox = memo(
  ({
    label,
    name,
    defaultChecked = false,
    value,
    handleChange,
  }: AdminCheckboxProps) => {
    const [checked, setChecked] = useState(defaultChecked);

    return (
      <Paper sx={{ px: 1 }}>
        <FormControlLabel
          label={label}
          name={name}
          control={
            <Checkbox
              value={value ? value : checked}
              checked={checked}
              onChange={(e) => {
                setChecked(e.currentTarget.checked);
                if (handleChange) {
                  handleChange(e);
                }
              }}
            />
          }
        />
      </Paper>
    );
  },
);
