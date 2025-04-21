import React from 'react';
import { Field } from 'formik';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';

import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const SelectField = ({ id, name, options, ...props }) => {
  return (
    <Field name={name}>
      {({ field }) => (
        <FormControl fullWidth>
          <InputLabel id={`${id}-label`} style={{ display: 'none' }}>
            {props.label}
          </InputLabel>
          <Select
            className="w-full"
            labelId={`${id}-label`}
            id={id}
            displayEmpty
            {...field}
            {...props}
            IconComponent={ArrowDropDownIcon}
          >
            <MenuItem value="">
              <em>Выберите опцию</em>
            </MenuItem>
            {options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}
    </Field>
  );
};

export default SelectField;
