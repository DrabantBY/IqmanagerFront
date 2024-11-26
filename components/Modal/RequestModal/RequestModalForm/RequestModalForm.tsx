import { Field } from 'formik';
import { useTranslation } from 'next-i18next';
import CustomFormikCheckbox from '../../Formik/Fields/CustomFormikCheckbox';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import CustomFormikTextArea from '../../Formik/Fields/CustomFormikTextArea';
import FormikCaptchaComponent from '../../Formik/Fields/FormikCaptchaComponent';
import FormikSingleImageUploadField from '../../Formik/Fields/FormikSingleImageUploadField';

const RequestModalForm = () => {
  const { t } = useTranslation('modals');
  return (
    <>
      {/* {JSON.stringify(values)} */}
      <Field
        component={CustomFormikInputField}
        name={'name'}
        label={t('name')}
      />
      <Field
        component={CustomFormikPhoneField}
        name={'phone'}
        label={t('phone')}
      />
      <Field
        component={CustomFormikTextArea}
        name={'requestText'}
        label={t('request-txt')}
      />
      <FormikSingleImageUploadField name={'image'} />
      <Field
        component={CustomFormikCheckbox}
        label={`Я ознакомился(ась) с `}
        name={'policy'}
        href="/privacy-policy"
      />
      <FormikCaptchaComponent name={'captchaOk'} />
    </>
  );
};

export default RequestModalForm;
