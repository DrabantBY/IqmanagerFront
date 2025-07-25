import { Field } from 'formik';

import React from 'react';
import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';
import CustomFormikTextArea from '../../../Formik/Fields/CustomFormikTextArea';

const CommentsForm = () => {
  return (
    <>
      <Field
        name="comments.eventName"
        label="Название заказа"
        component={CustomFormikInputField}
        maxLen={49}
      />
      <Field
        name="comments.comment"
        label="Комментарий"
        component={CustomFormikTextArea}
        placeholder="Во избежание ошибок рекомендуем еще раз уточнить время и место"
      />
    </>
  );
};

export default CommentsForm;
