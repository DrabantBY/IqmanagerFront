import { memo, useId } from 'react';
import type { SelectChangeEvent } from '@mui/material/Select';

import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

type AdminSelectProps = {
  label: string;
  options: { value: string | number; label: string }[];
  name: string;
  defaultValue?: string | number;
  value?: string | number;
  onChange?: (e: SelectChangeEvent) => void;
};

export const AdminSelect = memo(
  ({ label, options, ...other }: AdminSelectProps) => {
    const labelId = useId();

    return (
      <FormControl size="small" fullWidth>
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select labelId={labelId} label={label} {...other}>
          {options.map(({ value, label }) => {
            return (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>
    );
  },
);
