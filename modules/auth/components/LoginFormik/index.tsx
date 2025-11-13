import { ErrorMessage, Field, Form, Formik } from 'formik';

import { DIALOG_TYPE_ENUM } from '@layout/enums';
import { DialogBtn } from '@layout/components';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { loginUserThunk } from '@common/redux';
import { ConfirmCheckbox } from '@common/ui';

import { PasswordField } from '@auth/components';

import { initialValues, validationSchema } from './validationSchema';
import { useAppDispatch } from 'store/store';

import styles from './styles.module.scss';

export const LoginFormik = () => {
  const dispatch = useAppDispatch();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(value) => dispatch(loginUserThunk(value))}
      onReset={() => initialValues}
    >
      {({ isValid, dirty }) => (
        <Form className={styles.formikForm}>
          <div className={styles.formikField}>
            <Field
              className={styles.formikInput}
              type="string"
              inputMode="numeric"
              name="username"
              placeholder="Логин"
            />
            <span className={styles.formikError}>
              <ErrorMessage name="username" />
            </span>
          </div>

          <PasswordField
            fieldClassName={styles.formikField}
            errorClassName={styles.formikError}
            name="password"
            inputMode="text"
            placeholder="Пароль"
            autoComplete="current-password"
          />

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
            <ConfirmCheckbox
              name="role"
              type="radio"
              value={ROLE_TYPE_ENUM.ADMIN}
            >
              Модератор
            </ConfirmCheckbox>
          </div>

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

          <div className={styles.formikFooter}>
            <DialogBtn
              className={styles.formikSignup}
              label="Нет аккаунта"
              type={DIALOG_TYPE_ENUM.SIGN_UP}
            />
            <DialogBtn
              className={styles.formikSignup}
              label="Забыл(a) пароль"
              type={DIALOG_TYPE_ENUM.RESET}
            />
          </div>
        </Form>
      )}
    </Formik>
  );
};
