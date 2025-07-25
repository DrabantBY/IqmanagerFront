import { Field, Formik } from 'formik';
import React from 'react';
import CustomFormikInputField from '../../../../../Modal/Formik/Fields/CustomFormikInputField';
import * as Yup from 'yup';

import Button from '../../../../../UI/Buttons/Button';

const SetEmailForm = () => {
  const validation = Yup.object().shape({
    email: Yup.string().email().required(),
  });
  return (
    <>
      <h3 className="text-lg font-medium mb-4">Email</h3>
      <Formik
        validationSchema={validation}
        initialValues={{
          email: '',
        }}
        onSubmit={() => {
          console.log('');
        }}
      >
        {(props) => (
          <form onSubmit={props.handleSubmit}>
            <Field
              component={CustomFormikInputField}
              name="email"
              label="Адрес электронной почты"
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

export default SetEmailForm;
