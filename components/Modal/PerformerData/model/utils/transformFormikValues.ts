import { FormikValues } from 'formik';

export const transformFormikValues = (values: FormikValues) => {
  for (const [key, value] of Object.entries(values)) {
    if (typeof value === 'number') {
      values[key] = value.toString();
    } else if (typeof value === 'boolean') {
      delete values[key];
    }
  }
  return values;
};
