import React from 'react';
import TextField, { TextFieldProps } from '@mui/material/TextField';
import { useField } from 'formik';

const FormicDatePicker = ({ name, ...otherProps }) => {
  const [field, meta] = useField(name);

  // Преобразуем дату из формата `2025-12-10T00:00:00Z` в `YYYY-MM-DD`
  const formatDate = (dateString) => {
    if (!dateString) return ''; // если дата пустая
    const date = new Date(dateString);
    return date.toISOString().split('T')[0]; // возвращаем только `YYYY-MM-DD`
  };

  const configTextField: TextFieldProps = {
    ...field,
    value: formatDate(field.value),
    ...otherProps,
    type: 'date',
    fullWidth: true,
    InputLabelProps: {
      shrink: true,
    },
    variant: 'outlined',
  };

  if (meta && meta.touched && meta.error) {
    configTextField.error = true;
    configTextField.helperText = meta.error;
  }

  return <TextField {...configTextField} />;
};

export default FormicDatePicker;
