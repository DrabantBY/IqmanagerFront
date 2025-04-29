import { Field } from 'formik';
import CustomFormikDatePicker from '../../Formik/Fields/CustomFormikDatePicker';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';

import * as Yup from 'yup';
import { passportOrgCode } from '../../../../consts/regex';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

interface Props {
  debug?: boolean;
}
const OrganizationDirectorPassportDataForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field
        component={CustomFormikInputField}
        label={'ФИО'}
        name={'fullName'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Серия паспорта'}
        name={'series'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Номер паспорта'}
        name={'number'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Кем выдан'}
        name={'whoIssued'}
      />
      <Field
        component={CustomFormikDatePicker}
        label={'Дата выдачи'}
        name={'whenIssued'}
        type={'date'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Код подразделения'}
        name={'unitCode'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Адрес регистрации'}
        name={'registrationAddress'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Действующего на основании'}
        name={'actingOnTheBasics'}
      />
    </>
  );

  const normalSchema = Yup.object().shape({
    fullName: Yup.string()
      .required('"ФИО" обязательное поле')
      .min(3, 'Минимум 3 символа'),
    series: Yup.string()
      .required('"Серия" обязательное поле')
      .matches(/^\d{4}$/, 'Серия должна состоять из 4 цифр'),
    number: Yup.string()
      .required('"Номер" обязательное поле')
      .matches(/^\d{6}$/, 'Номер должен состоять из 6 цифр'),
    whoIssued: Yup.string().required('"Кем выдан" обязательное поле'),
    whenIssued: Yup.date()
      .required("'Дата выдачи' обязательное поле")
      .min(10, 'Минимум 10 цифр'),
    unitCode: Yup.string()
      .required('"Код подразделения" обязательное поле')
      .matches(passportOrgCode, 'Код должен быть вида ХХХ-ХХХ'),
    registrationAddress: Yup.string().required(
      '"Адрес регистрации" обязательное поле',
    ),
    actingOnTheBasics: Yup.string().required(
      "'Действующего на основании' обязательное поле",
    ),
  });

  const debugSchema = Yup.object().shape({
    fullName: Yup.string(),
    series: Yup.string(),
    number: Yup.string(),
    whoIssued: Yup.string(),
    whenIssued: Yup.string(),
    unitCode: Yup.string(),
    registrationAddress: Yup.string(),
    actingOnTheBasics: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: 'Паспортные данные руководителя',
    step: PerformerDataFormsEnum.ORGANIZATION_DIRECTOR_PASSPORT_FORM,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default OrganizationDirectorPassportDataForm;
