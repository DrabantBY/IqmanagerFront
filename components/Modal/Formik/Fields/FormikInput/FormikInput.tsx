import { ErrorMessage, useField } from 'formik';
import { Input } from '../../../../UI/Input/Input';
import { ErorrComponent } from '../../../../UI/ErrorComponent/ErorrComponent';


interface FormikProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [x: string]: any;
  name: string;
}

export const FormikInput = ({ label,  ...props }: FormikProps) => {
  const [field, meta] = useField(props);
  return (
    <>
      <label htmlFor={props.name}>{label}</label>
      <Input {...field} {...props} />
      <ErrorMessage
        name={props.name}
        {...meta}
        component={ErorrComponent}
      />
    </>
  );
};
