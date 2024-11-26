import { Field } from "formik";
import CustomFormikInputField from "../../Formik/Fields/CustomFormikInputField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";

interface Props {
  debug?: boolean;
}
const RegistrationINNForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field label={"ИНН"} name={"INN"} component={CustomFormikInputField} />
      <Field
        label={"Адрес регистрации"}
        name={"registrationAddress"}
        component={CustomFormikInputField}
      />
    </>
  );
  const normalSchema = Yup.object().shape({
    INN: Yup.string(),
    registrationAddress: Yup.string(),
  });
  const debugSchema = Yup.object().shape({
    INN: Yup.string(),
    registrationAddress: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: "Регистрация и ИНН",
    step: PerformerDataFormsEnum.REGISTRATION_INN,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default RegistrationINNForm;
