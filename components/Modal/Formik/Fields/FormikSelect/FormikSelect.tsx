import { ErrorMessage, useField } from 'formik';
import { ErorrComponent } from '../../../../UI/ErrorComponent/ErorrComponent';
import { Option, Select } from '../../../../UI/Select/Select';

interface FormikProps<T extends string | number> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [x: string]: any;
  name: string;
  options?: Option<T>[];
}

export const FormikSelect = <T extends string | number>({
  label,
  options,
  ...props
}: FormikProps<T>) => {
  const [field, meta, helpers] = useField(props);

  return (
    <div className="inputWrapper">
      <label className="inputLabel w-[40%]" htmlFor={props.name}>
        {label}
      </label>
      <Select
        {...field}
        {...props}
        options={options}
        onChange={helpers.setValue}
      />
      <ErrorMessage name={props.name} {...meta} component={ErorrComponent} />
    </div>
  );
};
