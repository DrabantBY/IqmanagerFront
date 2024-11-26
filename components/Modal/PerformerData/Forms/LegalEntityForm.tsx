import { Field } from "formik";
import CustomFormikInputField from "../../Formik/Fields/CustomFormikInputField";
import CustomFormikPhoneField from "../../Formik/Fields/CustomFormikPhoneField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";

interface Props {
  debug?: boolean;
}
const LegalEntityForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field
        component={CustomFormikInputField}
        name={"companyFullName"}
        label={"Наименование организации"}
      />
      <Field component={CustomFormikInputField} name={"OGRN"} label={"ОГРН"} />
      <Field component={CustomFormikInputField} name={"INN"} label={"ИНН"} />
      <Field component={CustomFormikInputField} name={"KPP"} label={"КПП"} />
      <Field
        component={CustomFormikInputField}
        name={"legalAddress"}
        label={"Юридический адрес"}
      />
      <Field
        component={CustomFormikPhoneField}
        name={"companyPhone"}
        label={"Телефон организации"}
      />
      <Field
        component={CustomFormikInputField}
        name={"bankName"}
        label={"Наименование банка"}
      />
      <Field
        component={CustomFormikInputField}
        name={"settlementAccount"}
        label={"Расчетный счет"}
      />
      <Field
        component={CustomFormikInputField}
        name={"correspondentAccount"}
        label={"Корреспондентский счет"}
      />
      <Field component={CustomFormikInputField} name={"BIK"} label={"БИК"} />
    </>
  );

  const normalSchema = Yup.object().shape({
    companyFullName: Yup.string().required(),
    OGRN: Yup.string().required(),
    INN: Yup.string().required(),
    KPP: Yup.string().required(),
    legalAddress: Yup.string().required(),
    companyPhone: Yup.string().required(),
    bankName: Yup.string().required(),
    settlementAccount: Yup.string().required(),
    correspondentAccount: Yup.string().required(),
    BIK: Yup.string().required(),
  });
  const debugSchema = Yup.object().shape({
    companyFullName: Yup.string(),
    OGRN: Yup.string(),
    INN: Yup.string(),
    KPP: Yup.string(),
    legalAddress: Yup.string(),
    companyPhone: Yup.string(),
    bankName: Yup.string(),
    settlementAccount: Yup.string(),
    correspondentAccount: Yup.string(),
    BIK: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: "Данные юридического лица",
    step: PerformerDataFormsEnum.LEGAL_ENTITY_FORM,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default LegalEntityForm;
