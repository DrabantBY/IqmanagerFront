import React from 'react';
import TextField from '@mui/material/TextField';
import { useField } from 'formik';
import { TextFieldProps } from '@mui/material/TextField';

interface FormicNumberFieldProps extends Omit<TextFieldProps, 'type'> {
  name: string;
  min?: number;
  step?: number;
  max?: number;
}

const FormicNumberField: React.FC<FormicNumberFieldProps> = ({
  name,
  min = 1,
  step = 1,
  max = 1000000,
  ...otherProps
}) => {
  const [field, meta] = useField(name);

  const configNumberField: TextFieldProps = {
    ...field,
    ...otherProps,
    fullWidth: true,
    variant: 'outlined',
    type: 'number',
    inputProps: {
      min: min,
      step: step,
      max: max,
    },
  };

  if (meta.touched && meta.error) {
    configNumberField.error = true;
    configNumberField.helperText = meta.error;
  }

  return <TextField {...configNumberField} />;
};

export default FormicNumberField;
