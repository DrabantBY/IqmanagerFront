import { Field } from 'formik';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import * as Yup from 'yup';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

interface Props {
  debug?: boolean;
}
const IndividualEntrepreneurForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <Field
        type="string"
        inputMode="string"
        component={CustomFormikInputField}
        label="Наименование ИП"
        name="IPName"
      />
      <Field
        type="string"
        inputMode="numeric"
        component={CustomFormikInputField}
        label="ОГРН"
        name="OGRN"
      />
      <Field
        type="string"
        inputMode="numeric"
        component={CustomFormikInputField}
        label="ИНН"
        name="inn"
      />
      <Field
        type="string"
        inputMode="string"
        component={CustomFormikInputField}
        label="Адрес местонахождения"
        name="address"
      />
      <Field
        type="string"
        inputMode="string"
        component={CustomFormikInputField}
        label="Наименование банка"
        name="bank"
      />
      <Field
        type="string"
        inputMode="string"
        component={CustomFormikInputField}
        label="Расчетный счет"
        name="settlementAccount"
      />
      <Field
        type="string"
        inputMode="string"
        component={CustomFormikInputField}
        label="Корреспондентский счет"
        name="correspondentAccount"
      />
      <Field
        type="string"
        inputMode="string"
        component={CustomFormikInputField}
        label="БИК"
        name="bik"
      />
    </>
  );

  const normalSchema = Yup.object().shape({
    IPName: Yup.string().required('Обязательное поле'),
    OGRN: Yup.string()
      .required('Обязательное поле')
      .matches(/^\d{15}$/, 'Должен содержать 15 цифр'),
    inn: Yup.string()
      .required('Обязательное поле')
      .matches(/^\d{10,12}$/, 'Должен содержать 10 или 12 цифр'),
    address: Yup.string().required('Обязательное поле'),
    bank: Yup.string().required('Обязательное поле'),
    settlementAccount: Yup.string()
      .required('Обязательное поле')
      .matches(/^\d{20}$/, 'Должен содержать 20 цифр'),
    correspondentAccount: Yup.string()
      .required('Обязательное поле')
      .matches(/^\d{20}$/, 'Должен содержать 20 цифр'),
    bik: Yup.string()
      .required('Обязательное поле')
      .matches(/^\d{9}$/, 'Должен содержать 9 цифр'),
  });
  const debugSchema = Yup.object().shape({
    IPName: Yup.string(),
    OGRN: Yup.string(),
    inn: Yup.string(),
    address: Yup.string(),
    bank: Yup.string(),
    settlementAccount: Yup.string(),
    correspondentAccount: Yup.string(),
    bik: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: 'Данные индивидуального предпринимателя',
    step: PerformerDataFormsEnum.INDIVIDUAL_ENTR_FORM,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default IndividualEntrepreneurForm;
