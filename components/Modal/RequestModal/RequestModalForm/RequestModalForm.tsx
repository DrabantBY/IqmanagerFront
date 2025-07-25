import { Field } from 'formik';

import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import CustomFormikTextArea from '../../Formik/Fields/CustomFormikTextArea';
import FormikCaptchaComponent from '../../Formik/Fields/FormikCaptchaComponent';
import FormikSingleImageUploadField from '../../Formik/Fields/FormikSingleImageUploadField';
import AgreementCheckbox from '../../Formik/Fields/CustomFormikCheckbox';

const RequestModalForm = () => {
  return (
    <>
      <Field component={CustomFormikInputField} name="name" label="Имя" />
      <Field component={CustomFormikPhoneField} name="phone" label="Фамилия" />
      <Field
        component={CustomFormikTextArea}
        name="requestText"
        label="Текст заявки"
      />
      <FormikSingleImageUploadField name={'image'} />
      <AgreementCheckbox
        name="policy"
        label="Ознакомлен(а) с"
        linkHref="/privacy-policy"
        linkText="Политикой конфиденциальности"
        afterLink="и согласен(на) на обработку персональных данных"
      />

      <FormikCaptchaComponent name={'captchaOk'} />
    </>
  );
};

export default RequestModalForm;
