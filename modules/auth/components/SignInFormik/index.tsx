import { Formik, Form, Field, ErrorMessage } from 'formik';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { loginUserThunk } from '@common/redux';
import { ConfirmCheckbox } from '@common/ui';

import { initialValues, validationSchema } from './validationSchema';
import { useAppDispatch } from 'store/store';

import styles from './styles.module.scss';

export const SignInFormik = () => {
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
              type="text"
              inputMode="text"
              className={styles.formikInput}
              name="username"
              placeholder="Имя"
            />

            <span className={styles.formikError}>
              <ErrorMessage name="username" />
            </span>
          </div>

          <div className={styles.formikField}>
            <Field
              type="string"
              inputMode="numeric"
              className={styles.formikInput}
              name="phone"
              placeholder="Телефон"
            />
            <span className={styles.formikError}>
              <ErrorMessage className={styles.formikError} name="phone" />
            </span>
          </div>

          <div className={styles.formikField}>
            <Field
              type="password"
              inputMode="string"
              className={styles.formikInput}
              name="password"
              placeholder="Пароль"
            />
            <span className={styles.formikError}>
              <ErrorMessage className={styles.formikError} name="password" />
            </span>
          </div>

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
        </Form>
      )}
    </Formik>
  );
};
