import { Field } from 'formik';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import * as Yup from 'yup';
import { phoneRegExp } from '../../../../consts/regex';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

interface Props {
  debug?: boolean;
}
const LegalEntityForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field
        component={CustomFormikInputField}
        name={'fullNameOrg'}
        label={'Наименование организации'}
      />
      <Field
        component={CustomFormikInputField}
        name={'OGRN'}
        label={'ОГРН'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        name={'inn'}
        label={'ИНН'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        name={'KPP'}
        label={'КПП'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        name={'organisationAddress'}
        label={'Юридический адрес'}
      />
      <Field
        component={CustomFormikPhoneField}
        name={'phoneOrg'}
        label={'Телефон организации'}
        type={'tel'}
      />
      <Field
        component={CustomFormikInputField}
        name={'bank'}
        label={'Наименование банка'}
      />
      <Field
        component={CustomFormikInputField}
        name={'settlementAccount'}
        label={'Расчетный счет'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        name={'correspondentAccount'}
        label={'Корреспондентский счет'}
        type={'number'}
      />
      <Field
        component={CustomFormikInputField}
        name={'bik'}
        label={'БИК'}
        type={'number'}
      />
    </>
  );

  const normalSchema = Yup.object().shape({
    fullNameOrg: Yup.string().required('Поле обязательно для заполнения'),
    OGRN: Yup.number()
      .test(
        'len',
        'Должен содержать 13 цифр',
        (val) => typeof val === 'number' && val.toString().length === 13,
      )
      .required('Поле обязательно для заполнения'),
    inn: Yup.string()
      .matches(/^\d{10,12}$/, 'ИНН должен состоять из 10 или 12 цифр')
      .required('Поле обязательно для заполнения'),
    KPP: Yup.number()
      .test(
        'len',
        'Должен содержать 9 цифр',
        (val) => typeof val === 'number' && val.toString().length === 9,
      )
      .required('Поле обязательно для заполнения'),
    organisationAddress: Yup.string().required(
      'Поле обязательно для заполнения',
    ),
    phoneOrg: Yup.string()
      .matches(phoneRegExp, 'Неверный формат телефона')
      .required('Поле обязательно для заполнения'),
    bank: Yup.string().required('Поле обязательно для заполнения'),
    settlementAccount: Yup.number()
      .test(
        'len',
        'Должен содержать 20 цифр',
        (val) => typeof val === 'number' && val.toString().length === 20,
      )
      .required('Поле обязательно для заполнения'),
    correspondentAccount: Yup.number()
      .test(
        'len',
        'Должен содержать 20 цифр',
        (val) => typeof val === 'number' && val.toString().length === 20,
      )
      .required('Поле обязательно для заполнения'),
    bik: Yup.number()
      .test(
        'len',
        'Должен содержать 9 цифр',
        (val) => typeof val === 'number' && val.toString().length === 9,
      )
      .required('Поле обязательно для заполнения'),
  });
  const debugSchema = Yup.object().shape({
    fullNameOrg: Yup.string(),
    OGRN: Yup.string(),
    inn: Yup.string(),
    KPP: Yup.string(),
    organisationAddress: Yup.string(),
    phoneOrg: Yup.string(),
    bank: Yup.string(),
    settlementAccount: Yup.string(),
    correspondentAccount: Yup.string(),
    bik: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: 'Данные юридического лица',
    step: PerformerDataFormsEnum.LEGAL_ENTITY_FORM,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default LegalEntityForm;
