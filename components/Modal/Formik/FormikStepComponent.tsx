import { FormikConfig, FormikValues } from 'formik';
import { ReactElement } from 'react';
import * as Yup from 'yup';

interface IStepProps {
  validationSchema?: Yup.AnySchema;
  stepHeader: string;
  component: ReactElement;
}

export interface FormikStepProps
  extends Pick<FormikConfig<FormikValues>, 'children' | 'validationSchema'> {
  label: string;
}

const FormikStepComponent: React.FC<IStepProps> = (props) => {
  return props.component;
};

export default FormikStepComponent;
