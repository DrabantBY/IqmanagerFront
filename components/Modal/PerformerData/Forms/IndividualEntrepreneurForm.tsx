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
        component={CustomFormikInputField}
        label="Наименование ИП"
        name="IPName"
      />
      <Field
        component={CustomFormikInputField}
        label="ОГРН"
        name="OGRN"
        type="number"
      />
      <Field
        component={CustomFormikInputField}
        label="ИНН"
        name="inn"
        type="number"
      />
      <Field
        component={CustomFormikInputField}
        label="Адрес местонахождения"
        name="address"
      />
      <Field
        component={CustomFormikInputField}
        label="Наименование банка"
        name="bank"
      />
      <Field
        component={CustomFormikInputField}
        label="Расчетный счет"
        name="settlementAccount"
        type="number"
      />
      <Field
        component={CustomFormikInputField}
        label="Корреспондентский счет"
        name="correspondentAccount"
        type="number"
      />
      <Field
        component={CustomFormikInputField}
        label="БИК"
        name="bik"
        type="number"
      />
    </>
  );

  const normalSchema = Yup.object().shape({
    IPName: Yup.string().required('Обязательное поле'),
    OGRN: Yup.number()
      .test(
        'len',
        'Должен содержать 15 цифр',
        (val) => !!val && val.toString().length === 15,
      )
      .required('Обязательное поле'),
    inn: Yup.string()
      .matches(/^\d{10,12}$/, 'ИНН должен состоять из 10 или 12 цифр')
      .required('Обязательное поле'),
    address: Yup.string().required('Обязательное поле'),
    bank: Yup.string().required('Обязательное поле'),
    settlementAccount: Yup.number()
      .test(
        'len',
        'Должен содержать 20 цифр',
        (val) => !!val && val.toString().length === 20,
      )
      .required('Обязательное поле'),
    correspondentAccount: Yup.number()
      .test(
        'len',
        'Должен содержать 20 цифр',
        (val) => !!val && val.toString().length === 20,
      )
      .required('Обязательное поле'),
    bik: Yup.number()
      .test(
        'len',
        'Должен содержать 9 цифр',
        (val) => !!val && val.toString().length === 9,
      )
      .required('Обязательное поле'),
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
