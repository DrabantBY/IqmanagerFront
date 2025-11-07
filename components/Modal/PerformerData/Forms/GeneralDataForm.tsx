import Link from 'next/link';
import * as Yup from 'yup';

import { Field } from 'formik';
import { ConfirmCheckbox } from '@common/ui';

import { phoneRegExp } from 'consts/regex';

import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import FormikAreaSelectionField from '../../Formik/Fields/FormikAreaSelectionField';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

interface Props {
  debug?: boolean;
}

const GeneralDataForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <Field component={CustomFormikInputField} label="Имя" name="name" />
      <Field
        component={CustomFormikInputField}
        label="Фамилия"
        name="lastName"
      />
      <Field
        component={CustomFormikInputField}
        label="Отчество"
        name="patronymic"
      />
      <Field
        component={CustomFormikInputField}
        label="Адрес электронной почты"
        name="mail"
        type="email"
      />
      <Field
        component={CustomFormikPhoneField}
        name="phone"
        label="Номер телефона"
        type="tel"
      />
      <FormikAreaSelectionField
        cityFieldName="city"
        countryFieldName="country"
        regionFieldName="region"
      />

      <ConfirmCheckbox name="policy" type="checkbox">
        Ознакомлен(а) с&nbsp;
        <Link href="/policy" target="_blank">
          Политикой конфиденциальности
        </Link>
        &nbsp;и даю согласие на обработку моих персональных данных и получение
        информации через смс и на мою электронную почту
      </ConfirmCheckbox>
    </>
  );

  const NormalSchema = Yup.object().shape({
    name: Yup.string().required('Поле Имя обязательно для заполнения'),
    lastName: Yup.string().required('Поле Фамилия обязательно для заполнения'),
    patronymic: Yup.string().required(
      'Поле Отчество обязательно для заполнения',
    ),
    mail: Yup.string()
      .email('Некорректный адрес электронной почты')
      .required('Почта обязательна для заполнения')
      .min(6),
    phone: Yup.string()
      .matches(phoneRegExp, 'Некорректный номер телефона')
      .required('Поле Телефон обязательно для заполнения'),
    city: Yup.string(),
    region: Yup.string().required('Поле Область обязательно для заполнения'),
    country: Yup.string().required('Поле Страна обязательно для заполнения'),
    policy: Yup.boolean()
      .required(
        'Поставьте галочку "Ознакомлен(а)" с Политикой конфиденциальности',
      )
      .oneOf(
        [true],
        'Поставьте галочку "Ознакомлен(а)" с Политикой конфиденциальности',
      ),
  });

  const DebugSchema = Yup.object().shape({
    name: Yup.string(),
    lastName: Yup.string(),
    patronymic: Yup.string(),
    mail: Yup.string().email(),
    phone: Yup.string(),
    city: Yup.string(),
    region: Yup.string(),
    country: Yup.string(),
  });

  const step: FormStepType = {
    component,
    header: 'Персональные данные',
    step: PerformerDataFormsEnum.GENERAL_DATA,
    validationSchema: debug ? DebugSchema : NormalSchema,
  };

  return step;
};

export default GeneralDataForm;
