import { Field } from 'formik';
import { useTranslation } from 'next-i18next';
import React from 'react';
import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';

const PeopleSelectionForm = () => {
  const { t } = useTranslation('modals');
  return (
    <>
      <Field
        name="people.numPeople"
        label={t('number-people')}
        component={CustomFormikInputField}
      />
    </>
  );
};

export default PeopleSelectionForm;
