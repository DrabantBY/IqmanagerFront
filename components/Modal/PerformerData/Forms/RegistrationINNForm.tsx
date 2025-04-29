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
const RegistrationINNForm = ({ debug }: Props) => {
  const component = (
    <>
      <Field
        label={'ИНН'}
        name={'inn'}
        component={CustomFormikInputField}
        type={'number'}
      />
      <Field
        label={'Адрес регистрации'}
        name={'registrationAddress'}
        component={CustomFormikInputField}
      />
    </>
  );
  const normalSchema = Yup.object().shape({
    inn: Yup.string()
      .matches(/^\d{10,12}$/, 'ИНН должен состоять из 10 или 12 цифр')
      .required('Обязательное поле'),
    registrationAddress: Yup.string().required('Обязательное поле'),
  });
  const debugSchema = Yup.object().shape({
    inn: Yup.string(),
    registrationAddress: Yup.string(),
  });
  const data: FormStepType = {
    component,
    header: 'Регистрация и ИНН',
    step: PerformerDataFormsEnum.REGISTRATION_INN,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default RegistrationINNForm;
