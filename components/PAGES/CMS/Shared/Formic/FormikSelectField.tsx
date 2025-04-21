import React from 'react';
import { useField } from 'formik';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import FormHelperText from '@mui/material/FormHelperText';

interface FormikSelectFieldProps {
  name: string;
  label: string;
  options: { value: string | number; label: string; disabled?: boolean }[];
}

const FormikSelectField: React.FC<FormikSelectFieldProps> = ({
  name,
  label,
  options,
}) => {
  const [field, meta, helpers] = useField(name);

  const handleChange = (event: SelectChangeEvent<string>) => {
    helpers.setValue(event.target.value);
  };

  return (
    <FormControl
      fullWidth
      variant="outlined"
      error={meta.touched && !!meta.error}
    >
      <InputLabel>{label}</InputLabel>
      <Select
        {...field}
        label={label}
        onChange={handleChange}
        value={field.value || options[0].value}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={option?.disabled ?? false}
          >
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {meta.touched && meta.error ? (
        <FormHelperText>{meta.error}</FormHelperText>
      ) : null}
    </FormControl>
  );
};

export default FormikSelectField;
