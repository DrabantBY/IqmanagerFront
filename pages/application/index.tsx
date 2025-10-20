import Head from 'next/head';
import Link from 'next/link';

import { Formik, Form, Field, ErrorMessage } from 'formik';

import { ConfirmCheckbox } from '@common/ui';
import { useBitrixLead } from '@common/hooks';

import { initialValues, validationSchema } from './validationSchema';

import styles from './page.module.scss';

const ApplicationPage = () => {
  const submitForm = useBitrixLead();

  return (
    <>
      <Head>
        <title>Заявка | IQ Manager</title>
        <meta name="description" content="форма для оформления заявки" />
      </Head>
      <section>
        <div className="__container">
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
                    <ErrorMessage
                      className={styles.formikError}
                      name="COMMENTS"
                    />
                  </span>
                </div>

                <ConfirmCheckbox name="policy">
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
        </div>
      </section>
    </>
  );
};

export default ApplicationPage;
