import { Field } from "formik";
import CustomFormikInputField from "../../Formik/Fields/CustomFormikInputField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";

interface Props {
  debug?: boolean;
}
const IndividualEntrepreneurForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <Field
        component={CustomFormikInputField}
        label="Наименование ИП"
        name="IPName"
      />
      <Field component={CustomFormikInputField} label="ОГРН" name="OGRN" />
      <Field component={CustomFormikInputField} label="ИНН" name="INN" />
      <Field
        component={CustomFormikInputField}
        label="Адрес местонахождения"
        name="address"
      />
      <Field
        component={CustomFormikInputField}
        label="Наименование банка"
        name="bankName"
      />
      <Field
        component={CustomFormikInputField}
        label="Расчетный счет"
        name="settlementAccount"
      />
      <Field
        component={CustomFormikInputField}
        label="Корреспондентский счет"
        name="correspondentAccount"
      />
      <Field component={CustomFormikInputField} label="БИК" name="BIK" />
    </>
  );

  const normalSchema = Yup.object().shape({
    IPName: Yup.string().required(),
    OGRN: Yup.string().required(),
    INN: Yup.string().required(),
    address: Yup.string().required(),
    bankName: Yup.string().required(),
    settlementAccount: Yup.string().required(),
    correspondentAccount: Yup.string().required(),
    BIK: Yup.string().required(),
  });
  const debugSchema = Yup.object().shape({
    IPName: Yup.string(),
    OGRN: Yup.string(),
    INN: Yup.string(),
    address: Yup.string(),
    bankName: Yup.string(),
    settlementAccount: Yup.string(),
    correspondentAccount: Yup.string(),
    BIK: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: "Данные индивидуального предпринимателя",
    step: PerformerDataFormsEnum.INDIVIDUAL_ENTR_FORM,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default IndividualEntrepreneurForm;
