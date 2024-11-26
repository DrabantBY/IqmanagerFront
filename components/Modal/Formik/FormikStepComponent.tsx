import { ReactElement } from "react";
import * as Yup from "yup";
interface IStepProps {
  validationSchema: Yup.AnySchema;
  stepHeader: string;
  component: ReactElement;
}
const FormikStepComponent: React.FC<IStepProps> = (props) => {
  return props.component;
};

export default FormikStepComponent;
