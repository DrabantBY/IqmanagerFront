import Link from 'next/link';

import { Formik, Form, Field, ErrorMessage } from 'formik';

import { ConfirmCheckbox } from '@common/ui';
import { useBitrixLead } from '@common/hooks';

import { initialValues, validationSchema } from './validationSchema';

import styles from './styles.module.scss';

export const ApplicationFormik = () => {
  const submitForm = useBitrixLead();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={({ policy, ...rest }) => submitForm(rest)}
      onReset={() => initialValues}
    >
      {({ isValid, dirty }) => (
        <Form className={styles.formikForm}>
          <h1 className={styles.formikTitle}>Оформить заявку</h1>
          <div className={styles.formikField}>
            <Field
              type="text"
              inputMode="text"
              className={styles.formikInput}
              name="NAME"
              placeholder="Имя"
            />

            <span className={styles.formikError}>
              <ErrorMessage name="NAME" />
            </span>
          </div>

          <div className={styles.formikField}>
            <Field
              type="string"
              inputMode="numeric"
              className={styles.formikInput}
              name="PHONE"
              placeholder="Телефон"
            />
            <span className={styles.formikError}>
              <ErrorMessage className={styles.formikError} name="PHONE" />
            </span>
          </div>

          <div className={styles.formikField}>
            <Field
              as="textarea"
              className={styles.formikInput}
              name="COMMENTS"
              placeholder="Комментарий"
            />
            <span className={styles.formikError}>
              <ErrorMessage className={styles.formikError} name="COMMENTS" />
            </span>
          </div>

          <ConfirmCheckbox name="policy" type="checkbox">
            Ознакомлен(а) с{' '}
            <Link href="/policy" target="_blank">
              Политикой конфиденциальности
            </Link>{' '}
            и даю согласие на обработку моих персональных данных
          </ConfirmCheckbox>

          <div className={styles.formikControls}>
            <button className={styles.formikReset} type="reset">
              сбросить
            </button>
            <button
              className={styles.formikSubmit}
              disabled={!isValid || !dirty}
              type="submit"
            >
              оставить
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
