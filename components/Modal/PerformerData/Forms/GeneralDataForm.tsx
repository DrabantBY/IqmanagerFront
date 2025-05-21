import { Field } from 'formik';
// import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import * as Yup from 'yup';
import { phoneRegExp } from '../../../../consts/regex';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import FormikAreaSelectionField from '../../Formik/Fields/FormikAreaSelectionField';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';
import AgreementCheckbox from '../../Formik/Fields/CustomFormikCheckbox';

interface Props {
  debug?: boolean;
}

const GeneralDataForm = ({ debug = false }: Props) => {
  // const { t } = useTranslation('modal');

  const component = (
    <>
      <Field component={CustomFormikInputField} label={'Имя'} name={'name'} />
      <Field
        component={CustomFormikInputField}
        label={'Фамилия'}
        name={'lastName'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Отчество'}
        name={'patronymic'}
      />
      <Field
        component={CustomFormikInputField}
        label={'Адрес электронной почты'}
        name={'mail'}
        type={'email'}
      />
      <Field
        component={CustomFormikPhoneField}
        name={'phone'}
        label={'Номер телефона'}
        type={'tel'}
      />
      <FormikAreaSelectionField
        cityFieldName={'city'}
        countryFieldName={'country'}
        regionFieldName={'region'}
      />
      <AgreementCheckbox
        name="policy"
        label="Ознакомлен(а) с"
        linkHref="/privacy-policy"
        linkText="Политикой конфиденциальности"
         afterLink="и согласен(на) на обработку персональных данных"
      />
      {/* <Field
        component={CustomFormikCheckbox}
        label={'Согласен на обработку персональных данных'}
        name={'policy'}
      /> */}
      <div className="w-full flex items-start">
        <h3 className="text-sm text-justify">
          Ставя галочку &ldquo;Согласен&ldquo; я подверждаю, что я ознакомился
          с&nbsp;
          <Link href={'/privacy-policy'} className="text-iqBlue font-bold">
            Политикой конфиденциальности
          </Link>
          &nbsp;и даю согласие на обработку моих персональных данных и получение
          информации по каналам связи (смс рассылка и рассылка по адресам
          электронной почты)
        </h3>
      </div>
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
      .oneOf(
        [true],
        'Поставьте галочку "Согласен" с Политикой конфиденциальности',
      )
      .required('Поставьте галочку "Согласен" с Политикой конфиденциальности'),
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
