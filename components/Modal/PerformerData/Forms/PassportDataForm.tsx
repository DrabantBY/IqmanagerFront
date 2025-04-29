import { Field } from 'formik';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import * as Yup from 'yup';
import CustomFormikDatePicker from '../../Formik/Fields/CustomFormikDatePicker';
import { passportOrgCode } from '../../../../consts/regex';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

interface Props {
  debug?: boolean;
}
const PassportDataForm = ({ debug = false }: Props) => {
  const normalSchema = Yup.object().shape({
    fullName: Yup.string()
      .required('ФИО обязательное поле')
      .min(3, 'Минимум 3 символа'),
    series: Yup.string()
      .matches(/^\d{4}$/, 'Серия должна состоять из 4 цифр')
      .required('Серия обязательное поле'),
    number: Yup.string()
      .matches(/^\d{6}$/, 'Номер должен состоять из 6 цифр')
      .required('Номер обязательное поле'),
    whoIssued: Yup.string().required('Кем выдан обязательное поле'),
    whenIssued: Yup.date()
      .required('Дата выдачи обязательное поле')
      .min(10, 'Минимум 10 цифр'),
    unitCode: Yup.string()
      .required('Код подразделения обязательное поле')
      .matches(passportOrgCode, 'Код должен быть вида ХХХ-ХХХ'),
  });
  const debugSchema = Yup.object().shape({
    fullName: Yup.string(),
    series: Yup.string(),
    number: Yup.string(),
    whoIssued: Yup.string(),
    whenIssued: Yup.string(),
    unitCode: Yup.string(),
  });

  const component = (
    <>
      <Field
        name={'fullName'}
        label={'ФИО'}
        component={CustomFormikInputField}
      />
      <Field
        name={'series'}
        label={'Серия'}
        component={CustomFormikInputField}
        type={'number'}
      />
      <Field
        name={'number'}
        label={'Номер'}
        component={CustomFormikInputField}
        type={'number'}
      />
      <Field
        name={'whoIssued'}
        label={'Кем выдан'}
        component={CustomFormikInputField}
      />
      <Field
        name={'whenIssued'}
        label={'Дата выдачи'}
        component={CustomFormikDatePicker}
        type={'date'}
      />
      <Field
        name={'unitCode'}
        label={'Код подразделения'}
        component={CustomFormikInputField}
      />
    </>
  );

  const data: FormStepType = {
    component,
    header: 'Паспортные данные',
    step: PerformerDataFormsEnum.PASSPORT_DATA,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default PassportDataForm;
