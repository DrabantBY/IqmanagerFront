import Link from 'next/link';
import { Field } from 'formik';

import { ConfirmCheckbox } from '@common/ui';

import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import CustomFormikTextArea from '../../Formik/Fields/CustomFormikTextArea';
import FormikCaptchaComponent from '../../Formik/Fields/FormikCaptchaComponent';
import FormikSingleImageUploadField from '../../Formik/Fields/FormikSingleImageUploadField';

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
      <FormikSingleImageUploadField name="image" />

      <ConfirmCheckbox name="policy">
        Ознакомлен(а) с&nbsp;
        <Link href="/privacy-policy">Политикой конфиденциальности</Link>&nbsp;и
        даю согласие на обработку моих персональных данных
      </ConfirmCheckbox>

      <FormikCaptchaComponent name="captchaOk" />
    </>
  );
};

export default RequestModalForm;
