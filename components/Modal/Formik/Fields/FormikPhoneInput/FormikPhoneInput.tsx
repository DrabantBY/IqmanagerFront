import { useField, useFormikContext } from 'formik';
import CustomFormikPhoneField from '../../../../Modal/Formik/Fields/CustomFormikPhoneField';

interface FormikProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [x: string]: any;
  name: string;
}

export const FormikPhoneInput = ({ props }: FormikProps) => {
  const [field, meta, helpers] = useField(props);
  const form = useFormikContext();
  return (
    <>
      <CustomFormikPhoneField
        label="Номер телефона"
        form={form}
        field={field}
        {...helpers}
        {...props}
        meta={meta}
      />
    </>
  );
};
