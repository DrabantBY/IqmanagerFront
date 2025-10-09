import { memo } from 'react';

import { Formik, Form, Field, ErrorMessage } from 'formik';

import Link from 'next/link';

import { ConfirmCheckbox, DialogModalShell } from '@common/ui';

import { useProposalForm } from './useProposalForm';

import { initialValues, validationSchema } from './validationSchema';

import styles from './styles.module.scss';

type ProposalFormProps = {
  className: string;
  label: string;
};

export const ProposalForm = memo(({ className, label }: ProposalFormProps) => {
  const submitForm = useProposalForm();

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
          onSubmit={async (values) => {
            await submitForm(values);
            hide();
          }}
          onReset={() => initialValues}
        >
          {({ isValid, dirty }) => (
            <Form>
              <div className={styles.formikField}>
                <Field
                  className={styles.formikInput}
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
                  name="phone"
                  placeholder="Телефон"
                />
                <span className={styles.formikError}>
                  <ErrorMessage className={styles.formikError} name="phone" />
                </span>
              </div>

              <div className={styles.formikField}>
                <Field
                  as="textarea"
                  className={styles.formikInput}
                  name="comments"
                  placeholder="Комментарий"
                />
                <span className={styles.formikError}>
                  <ErrorMessage
                    className={styles.formikError}
                    name="comments"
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
