import { Field, Formik } from 'formik';
import React from 'react';
import CustomFormikInputField from '../../../../../Modal/Formik/Fields/CustomFormikInputField';
import * as Yup from 'yup';

import Button from '../../../../../UI/Buttons/Button';

const SetPasswordForm = () => {
  const validation = Yup.object().shape({
    oldPassword: Yup.string()
      .min(8)
      // .matches(/[a-zA-Z]/)
      .required('Поле обязательно к заполнению'),
    newPassword: Yup.string()
      .min(8, 'Минимальная длина пароля - 8 символов')
      // .matches(/[a-zA-Z]/)
      .required('Поле обязательно к заполнению'),
    repeatNewPassword: Yup.string()
      .min(8)
      .required('Поле обязательно к заполнению')
      // .matches(/[a-zA-Z]/)
      .oneOf([Yup.ref('newPassword'), ''], 'Пароли должны совпадать'),
  });
  return (
    <>
      <h3 className="text-lg font-medium mb-4">Изменение пароля</h3>
      <Formik
        validationSchema={validation}
        initialValues={{
          oldPassword: '',
          newPassword: '',
          repeatNewPassword: '',
        }}
        onSubmit={() => {
          console.log('');
        }}
      >
        {(props) => (
          <form onSubmit={props.handleSubmit}>
            <Field
              component={CustomFormikInputField}
              name="oldPassword"
              label="Старый пароль"
            />
            <Field
              component={CustomFormikInputField}
              name="newPassword"
              label="Пароль"
            />
            <Field
              component={CustomFormikInputField}
              name="repeatNewPassword"
              label="Повторите пароль"
            />
            <div className="w-full">
              <div className="w-fit ml-auto">
                <Button
                  style="PRIMARY"
                  title="Подтвердить"
                  type="submit"
                  isLoading={props.isSubmitting}
                />
              </div>
            </div>
          </form>
        )}
      </Formik>
    </>
  );
};

export default SetPasswordForm;
