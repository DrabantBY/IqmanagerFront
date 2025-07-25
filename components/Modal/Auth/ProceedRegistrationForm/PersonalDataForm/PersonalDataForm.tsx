import { Field } from 'formik';
import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';
import FormikAreaSelectionField from '../../../Formik/Fields/FormikAreaSelectionField';

const PersonalDataForm = () => {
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
        name="email"
        label="Адрес электронной почты"
      />
      <Field
        component={CustomFormikInputField}
        name="socialLink"
        label="Ссылка на социальную сеть"
      />
      <FormikAreaSelectionField
        cityFieldName="city"
        countryFieldName="country"
        regionFieldName="region"
      />
    </>
  );
};

export default PersonalDataForm;
