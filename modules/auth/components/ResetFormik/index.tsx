import { Formik, Form, Field, ErrorMessage } from 'formik';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { ConfirmCheckbox } from '@common/ui';

import { PasswordField, SmsField } from '@auth/components';

import { AuthService } from '@auth/services';

import { initialValues, validationSchema } from './validationSchema';

import styles from './styles.module.scss';

export const ResetFormik = () => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={async ({ login, password, code, role }) =>
        await AuthService.resetPassword({ login, password, code, role })
      }
      onReset={() => initialValues}
    >
      {({ isValid, dirty }) => (
        <Form className={styles.formikForm}>
          <div className={styles.formikRadioField}>
            <ConfirmCheckbox
              name="role"
              type="radio"
              value={ROLE_TYPE_ENUM.CUSTOMER}
            >
              Заказчик
            </ConfirmCheckbox>

            <ConfirmCheckbox
              name="role"
              type="radio"
              value={ROLE_TYPE_ENUM.PERFORMER}
            >
              Исполнитель
            </ConfirmCheckbox>
          </div>

          <div className={styles.formikField}>
            <Field
              className={styles.formikInput}
              type="string"
              inputMode="text"
              name="login"
              placeholder="Телефон"
            />
            <span className={styles.formikError}>
              <ErrorMessage name="login" />
            </span>
          </div>

          <PasswordField
            fieldClassName={styles.formikField}
            errorClassName={styles.formikError}
            name="password"
            inputMode="text"
            placeholder="Новый пароль"
            autoComplete="new-password"
          />

          <PasswordField
            fieldClassName={styles.formikField}
            errorClassName={styles.formikError}
            name="confirm"
            inputMode="text"
            placeholder="Повторите пароль"
            autoComplete="new-password"
          />

          <SmsField
            fieldClassName={styles.formikField}
            errorClassName={styles.formikError}
            name="code"
            inputMode="text"
            placeholder="Код sms"
          />

          <div className={styles.formikControls}>
            <button className={styles.formikReset} type="reset">
              сбросить
            </button>
            <button
              className={styles.formikSubmit}
              disabled={!isValid || !dirty}
              type="submit"
            >
              отправить
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
