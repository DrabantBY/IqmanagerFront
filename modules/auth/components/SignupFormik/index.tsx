import Link from 'next/link';

import { Activity } from 'react';

import { Formik, Form, Field, ErrorMessage } from 'formik';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { ConfirmCheckbox } from '@common/ui';

import { DIALOG_TYPE_ENUM } from '@layout/enums';
import { DialogBtn } from '@layout/components';

import { PasswordField, SmsField } from '@auth/components';

import { initialValues, validationSchema } from './validationSchema';

import { useAppDispatch } from 'store/store';

import styles from './styles.module.scss';
import { signupUserThunk } from '@common/redux';

export const SignupFormik = () => {
  const dispatch = useAppDispatch();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={({ name, lastName, login, password, code, role }) =>
        dispatch(
          signupUserThunk({ name, lastName, login, password, code, role }),
        )
      }
      onReset={() => initialValues}
    >
      {({ values, isValid, dirty }) => (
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
              name="name"
              placeholder="Имя"
            />
            <span className={styles.formikError}>
              <ErrorMessage name="name" />
            </span>
          </div>
          <div className={styles.formikField}>
            <Field
              className={styles.formikInput}
              type="string"
              inputMode="text"
              name="lastName"
              placeholder="Фамилия"
            />
            <span className={styles.formikError}>
              <ErrorMessage name="lastName" />
            </span>
          </div>
          <div className={styles.formikField}>
            <Field
              className={styles.formikInput}
              type="string"
              inputMode="numeric"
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
            placeholder="Придумайте пароль"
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

          <ConfirmCheckbox name="policy" type="checkbox">
            Принимаю{' '}
            <Link href="/policy" target="_blank">
              Политику конфиденциальности
            </Link>{' '}
            и даю согласие на обработку моих персональных данных
          </ConfirmCheckbox>

          <Activity
            mode={
              values.role === ROLE_TYPE_ENUM.CUSTOMER ? 'visible' : 'hidden'
            }
          >
            <ConfirmCheckbox name="contract" type="checkbox">
              Принимаю условия{' '}
              <Link href="/contract" target="_blank">
                Публичного договора-оферты
              </Link>
            </ConfirmCheckbox>
          </Activity>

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
              className={styles.formikLogin}
              label="Уже есть аккаунт"
              type={DIALOG_TYPE_ENUM.SIGN_IN}
            />
          </div>
        </Form>
      )}
    </Formik>
  );
};
