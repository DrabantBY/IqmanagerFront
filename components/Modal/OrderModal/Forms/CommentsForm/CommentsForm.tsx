import { Field } from 'formik';
import { useTranslation } from 'next-i18next';
import React from 'react';
import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';
import CustomFormikTextArea from '../../../Formik/Fields/CustomFormikTextArea';

const CommentsForm = () => {
  const { t } = useTranslation('modals');
  return (
    <>
      <Field
        name="comments.eventName"
        label={t('order-name')}
        component={CustomFormikInputField}
        maxLen={49}
      />
      <Field
        name="comments.comment"
        label={t('comment')}
        component={CustomFormikTextArea}
        placeholder={t('comment-note')}
      />
    </>
  );
};

export default CommentsForm;
