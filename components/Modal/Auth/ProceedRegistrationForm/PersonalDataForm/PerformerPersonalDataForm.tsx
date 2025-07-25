import { Field } from 'formik';

import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';

const PerformerPersonalDataForm = () => {
  return (
    <>
      <Field component={CustomFormikInputField} name="firstName" label="Имя" />
      <Field
        component={CustomFormikInputField}
        name="secondName"
        label="Фамилия"
      />
      <Field
        component={CustomFormikInputField}
        name="mail"
        label="Адрес электронной почты"
      />
      <Field
        component={CustomFormikInputField}
        name="socialLink"
        label="Ссылка на социальную сеть"
      />
    </>
  );
};

export default PerformerPersonalDataForm;
