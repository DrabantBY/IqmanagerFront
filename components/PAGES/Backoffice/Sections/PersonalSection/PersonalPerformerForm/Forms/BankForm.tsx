import { Field } from "formik";
import CustomFormikInputField from "../../../../../../Modal/Formik/Fields/CustomFormikInputField";
import * as Yup from 'yup';
import { FormStepType } from "../../../../../../Modal/PerformerData/model/types/performerDataTypes";


interface Props {
  debug?: boolean;
}
const BankForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field
        component={CustomFormikInputField}
        name={'fullNameOfCardOwner'}
        label={'ФИО владельца карты'}
      />
      {/* <Field
        component={CustomFormikInputField}
        name={'cardNumber'}
        label={'Номер карты'}
        type={'number'}
      /> */}
      <Field
        component={CustomFormikInputField}
        label="Адрес местонахождения"
        name="address"
      />
      <Field
        component={CustomFormikInputField}
        name={'bankName'}
        label={'Наименование банка'}
      />
      <Field
        component={CustomFormikInputField}
        name={'bankAddress'}
        label={'Адрес банка'}
      />
      <Field
        component={CustomFormikInputField}
        name={'settlementAccount'}
        label={'Расчетный счет'}
      />
      <Field
        component={CustomFormikInputField}
        name={'correspondentAccount'}
        label={'Корреспондентский счет'}
      />
      <Field
        component={CustomFormikInputField}
        name={'bik'}
        label={'БИК'}
      />
    </>
  );

  const normalSchema = Yup.object().shape({
    fullNameOfCardOwner: Yup.string().required(
      'Поле обязательно для заполнения',
    ),
    // cardNumber: Yup.string()
    //   .matches(/[0-9]{13,16}/, 'Номер должен содержать от 13 до 16 цифр')
    //   .required('Поле обязательно для заполнения'),
    address: Yup.string().required('Обязательное поле'),
    bankAddress: Yup.string().required('Поле обязательно для заполнения'),
    bankName: Yup.string().required('Поле обязательно для заполнения'),
    settlementAccount: Yup.string()
      .matches(/^[0-9]{20}$/, 'Должен содержать 20 цифр')
      .required('Поле обязательно для заполнения'),
    correspondentAccount: Yup.string()
      .matches(/^\d{20}$/, 'Должен содержать 20 цифр')
      .required('Поле обязательно для заполнения'),
    bik: Yup.number()
      .test(
        'len',
        'Должен содержать 9 цифр',
        (val) => val && val.toString().length === 9,
      )
      .required('Поле обязательно для заполнения'),
  });

  const debugSchema = Yup.object().shape({
    fullNameOfCardOwner: Yup.string(),
    address: Yup.string(),
    // cardNumber: Yup.string(),
    bankAddress: Yup.string(),
    bankName: Yup.string(),
    settlementAccount: Yup.string(),
    correspondentAccount: Yup.string(),
    bik: Yup.string(),
  });

  const data: FormStepType = {
    component,
    header: 'Банковские данные',
    step: 'BankForm',
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default BankForm;
