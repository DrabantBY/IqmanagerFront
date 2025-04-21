import { useField } from 'formik';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';
import { ChangeEvent, FC } from 'react';

interface FormikCheckboxFieldProps {
  name: string;
  label?: string;
  color?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'error'
    | 'info'
    | 'success'
    | 'warning';
  disabled?: boolean;
  value: string | number;
}

const FormikMultipleCheckbox: FC<FormikCheckboxFieldProps> = ({
  name,
  label,
  color,
  disabled = false,
  value,
}) => {
  const [field, meta, helpers] = useField(name);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target;
    let updatedValue = [...(field.value || [])];

    if (checked) {
      updatedValue.push(value);
    } else {
      updatedValue = updatedValue.filter((item) => item !== value);
    }

    helpers.setValue(updatedValue);
  };

  return (
    <FormControl
      error={!!(meta.touched && meta.error)}
      fullWidth
      variant="outlined"
      sx={{
        opacity: disabled ? 0.5 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
      }}
    >
      <div className="flex gap-x-4 items-center">
        {label && <p className="smallText text-iqDarkGray">{label}</p>}
        <Checkbox
          {...field}
          onChange={handleChange}
          color={color || 'default'}
          checked={field.value?.includes(value) || false}
          disabled={disabled}
        />
      </div>
      {meta.touched && meta.error ? (
        <FormHelperText error>{meta.error}</FormHelperText>
      ) : null}
    </FormControl>
  );
};

export default FormikMultipleCheckbox;
