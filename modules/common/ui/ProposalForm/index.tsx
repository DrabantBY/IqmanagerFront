import { memo } from 'react';

import { Formik, Form, Field, ErrorMessage } from 'formik';

import Link from 'next/link';

import { ConfirmCheckbox, DialogModalShell } from '@common/ui';
import { useBitrixLead } from '@common/hooks';

import { initialValues, validationSchema } from './validationSchema';

import styles from './styles.module.scss';

type ProposalFormProps = {
  className: string;
  label: string;
};

export const ProposalForm = memo(({ className, label }: ProposalFormProps) => {
  const submitForm = useBitrixLead();

  return (
    <DialogModalShell
      openButton={(show) => (
        <button type="button" className={className} onClick={show}>
          {label}
        </button>
      )}
    >
      {(hide) => (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={async ({ policy, ...rest }) => {
            await submitForm(rest);
            hide();
          }}
          onReset={() => initialValues}
        >
          {({ isValid, dirty }) => (
            <Form>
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
      )}
    </DialogModalShell>
  );
});
