import { memo, useId } from 'react';

import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

type AdminSelectProps = {
  defaultValue?: string;
  label: string;
  name: string;
  options: { value: string; label: string }[];
};

export const AdminSelect = memo(
  ({ label, name, options, defaultValue }: AdminSelectProps) => {
    const labelId = useId();

    return (
      <FormControl size="small" fullWidth>
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select
          labelId={labelId}
          label={label}
          name={name}
          defaultValue={defaultValue}
        >
          {options.map(({ value, label }) => (
            <MenuItem key={value} value={value}>
              {label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  },
);
