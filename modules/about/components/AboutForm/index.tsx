import type { BitrixType } from '@common/types';

import { Formik, Form, Field } from 'formik';

import { AboutImage } from '@about/components';
import { useBitrixLead } from '@common/hooks';

import styles from './styles.module.scss';

export const initialValues: BitrixType.Body = {
  NAME: '',
  PHONE: '',
  COMMENTS: '',
};

type AboutFormProps = {
  id: string;
  title: string;
  srcImage: string;
  submitLabel: string;
};

export const AboutForm = ({
  id,
  title,
  srcImage,
  submitLabel,
}: AboutFormProps) => {
  const submitForm = useBitrixLead();

  return (
    <section id={id} className={styles.aboutFormShell}>
      <div className="__container">
        <AboutImage srcImage={srcImage} />

        <div className={styles.aboutFormContainer}>
          <h2 className="aboutPageTitle">{title}</h2>

          <Formik
            initialValues={initialValues}
            onSubmit={async (values: BitrixType.Body, { resetForm }) => {
              await submitForm(values);
              resetForm();
            }}
          >
            <Form className={styles.aboutFormBody}>
              <label className={styles.aboutFormField}>
                <Field
                  type="text"
                  inputMode="text"
                  name="NAME"
                  placeholder="Имя"
                  required
                />
              </label>

              <label className={styles.aboutFormField}>
                <Field
                  type="number"
                  inputMode="numeric"
                  name="PHONE"
                  placeholder="Телефон"
                  required
                />
              </label>

              <label className={styles.aboutFormField}>
                <Field
                  type="text"
                  inputMode="text"
                  name="COMMENTS"
                  placeholder="Комментарий"
                  required
                />
              </label>

              <button className="aboutPageLink" type="submit">
                {submitLabel}
              </button>
            </Form>
          </Formik>
        </div>
      </div>
    </section>
  );
};
