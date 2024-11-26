import { Field } from "formik";
import * as Yup from "yup";
import CustomFormikInputField from "../../Formik/Fields/CustomFormikInputField";
import CustomFormikPhoneField from "../../Formik/Fields/CustomFormikPhoneField";
import FormikAreaSelectionField from "../../Formik/Fields/FormikAreaSelectionField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";

interface Props {
  debug?: boolean;
}

const GeneralDataForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <Field component={CustomFormikInputField} label={"Имя"} name={"name"} />
      <Field
        component={CustomFormikInputField}
        label={"Фамилия"}
        name={"secondName"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Отчество"}
        name={"patronymicName"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Адрес Электронной почты"}
        name={"email"}
      />
      <Field
        component={CustomFormikPhoneField}
        name={"phone"}
        label={"Номер телефона"}
      />
      <FormikAreaSelectionField
        cityFieldName={"city"}
        countryFieldName={"country"}
        regionFieldName={"region"}
      />
    </>
  );

  const NormalSchema = Yup.object().shape({
    name: Yup.string().required(),
    secondName: Yup.string().required(),
    patronymicName: Yup.string(),
    email: Yup.string().email().required().min(6),
    phone: Yup.string().required(),
    city: Yup.string().required(),
    region: Yup.string().required(),
    country: Yup.string().required(),
  });
  const DebugSchema = Yup.object().shape({
    name: Yup.string(),
    secondName: Yup.string(),
    patronymicName: Yup.string(),
    email: Yup.string().email(),
    phone: Yup.string(),
    city: Yup.string(),
    region: Yup.string(),
    country: Yup.string(),
  });

  const step: FormStepType = {
    component,
    header: "Персональные данные",
    step: PerformerDataFormsEnum.GENERAL_DATA,
    validationSchema: debug ? DebugSchema : NormalSchema,
  };

  return step;
};

export default GeneralDataForm;
