import { Field } from "formik";
import CustomFormikInputField from "../../Formik/Fields/CustomFormikInputField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";
import CustomFormikDatePicker from "../../Formik/Fields/CustomFormikDatePicker";

interface Props {
  debug?: boolean;
}
const PassportDataForm = ({ debug = false }: Props) => {
  const normalSchema = Yup.object().shape({
    passportFullName: Yup.string().required(),
    passportSeries: Yup.string().required(),
    passportNumber: Yup.string().required(),
    passportIssuer: Yup.string().required(),
    passportIssueDate: Yup.string().required(),
    passportIssuerCode: Yup.string().required(),
  });
  const debugSchema = Yup.object().shape({
    passportFullName: Yup.string(),
    passportSeries: Yup.string(),
    passportNumber: Yup.string(),
    passportIssuer: Yup.string(),
    passportIssueDate: Yup.string(),
    passportIssuerCode: Yup.string(),
  });

  const component = (
    <>
      <Field
        name={"passportFullName"}
        label={"ФИО"}
        component={CustomFormikInputField}
      />
      <Field
        name={"passportSeries"}
        label={"Серия"}
        component={CustomFormikInputField}
      />
      <Field
        name={"passportNumber"}
        label={"Номер"}
        component={CustomFormikInputField}
      />
      <Field
        name={"passportIssuer"}
        label={"Кем выдан"}
        component={CustomFormikInputField}
      />
      <Field
        name={"passportIssueDate"}
        label={"Дата выдачи"}
        component={CustomFormikDatePicker}
      />
      <Field
        name={"passportIssuerCode"}
        label={"Код подразделения"}
        component={CustomFormikInputField}
      />
    </>
  );

  const data: FormStepType = {
    component,
    header: "Паспортные данные",
    step: PerformerDataFormsEnum.PASSPORT_DATA,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default PassportDataForm;
