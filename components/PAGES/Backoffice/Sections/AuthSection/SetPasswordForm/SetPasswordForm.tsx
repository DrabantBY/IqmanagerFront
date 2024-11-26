import { Field, Formik } from 'formik';
import React from 'react';
import CustomFormikInputField from '../../../../../Modal/Formik/Fields/CustomFormikInputField';
import * as Yup from 'yup';
import { useTranslation } from 'next-i18next';
import Button from '../../../../../UI/Buttons/Button';

const SetPasswordForm = () => {
  const { t } = useTranslation('modals');
  const validation = Yup.object().shape({
    oldPassword: Yup.string()
      .min(8, null)
      // .matches(/[a-zA-Z]/)
      .required(t('field-required')),
    newPassword: Yup.string()
      .min(8, t('register-password-min'))
      // .matches(/[a-zA-Z]/)
      .required(t('field-required')),
    repeatNewPassword: Yup.string()
      .min(8, null)
      .required(t('field-required'))
      // .matches(/[a-zA-Z]/)
      .oneOf([Yup.ref('newPassword'), '', null], t('passwords-not-same')),
  });
  return (
    <>
      <h3 className="text-lg font-medium mb-4">{t('PASSWORD-CHANGE')}</h3>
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
              label={t('old-password')}
            />
            <Field
              component={CustomFormikInputField}
              name="newPassword"
              label={t('password')}
            />
            <Field
              component={CustomFormikInputField}
              name="repeatNewPassword"
              label={t('repeat-password')}
            />
            <div className="w-full">
              <div className="w-fit ml-auto">
                <Button
                  style="PRIMARY"
                  title={t('confirm')}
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
