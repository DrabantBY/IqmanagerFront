import { Field } from "formik";
import CustomFormikDatePicker from "../../Formik/Fields/CustomFormikDatePicker";
import CustomFormikInputField from "../../Formik/Fields/CustomFormikInputField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";

interface Props {
  debug?: boolean;
}
const OrganizationDirectorPassportDataForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field
        component={CustomFormikInputField}
        label={"ФИО"}
        name={"passportFullName"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Серия паспорта"}
        name={"passportSeries"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Номер паспорта"}
        name={"passportNumber"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Кем выдан"}
        name={"passportIssuer"}
      />
      <Field
        component={CustomFormikDatePicker}
        label={"Дата выдачи"}
        name={"passportIssueDate"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Код подразделения"}
        name={"passportIssuerCode"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Адрес регистрации"}
        name={"passportRegistrationAddress"}
      />
      <Field
        component={CustomFormikInputField}
        label={"Действующего на основании"}
        name={"passportActingUpon"}
      />
    </>
  );

  const normalSchema = Yup.object().shape({
    passportFullName: Yup.string().required(),
    passportSeries: Yup.string().required(),
    passportNumber: Yup.string().required(),
    passportIssuer: Yup.string().required(),
    passportIssueDate: Yup.string().required(),
    passportIssuerCode: Yup.string().required(),
    passportRegistrationAddress: Yup.string().required(),
    passportActingUpon: Yup.string().required(),
  });
  const debugSchema = Yup.object().shape({
    passportFullName: Yup.string(),
    passportSeries: Yup.string(),
    passportNumber: Yup.string(),
    passportIssuer: Yup.string(),
    passportIssueDate: Yup.string(),
    passportIssuerCode: Yup.string(),
    passportRegistrationAddress: Yup.string(),
    passportActingUpon: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: "Паспортные данные руководителя",
    step: PerformerDataFormsEnum.ORGANIZATION_DIRECTOR_PASSPORT_FORM,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default OrganizationDirectorPassportDataForm;
