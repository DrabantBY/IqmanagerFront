import { Field } from 'formik';
import { useTranslation } from 'next-i18next';
import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';
// import FormikAreaSelectionField from '../../../Formik/Fields/FormikAreaSelectionField';

const PerformerPersonalDataForm = () => {
  const { t } = useTranslation('modals');
  return (
    <>
      <Field
        component={CustomFormikInputField}
        name="firstName"
        label={t('name')}
      />
      <Field
        component={CustomFormikInputField}
        name="secondName"
        label={t('surname')}
      />
      <Field
        component={CustomFormikInputField}
        name="mail"
        label={t("email")}
      />
      <Field
        component={CustomFormikInputField}
        name="socialLink"
        label={t('social-media-link')}
      />
      {/* <FormikAreaSelectionField
        cityFieldName="city"
        countryFieldName="country"
        regionFieldName="region"
      /> */}
    </>
  );
};

export default PerformerPersonalDataForm;
