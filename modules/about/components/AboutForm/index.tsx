import { AboutImage } from '@about/components';

import { useBitrixForm } from '@about/hooks';

import styles from './styles.module.scss';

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
  const submitForm = useBitrixForm();

  return (
    <section id={id} className={styles.aboutFormShell}>
      <div className="__container">
        <AboutImage srcImage={srcImage} />

        <div className={styles.aboutFormContainer}>
          <h2 className="aboutPageTitle">{title}</h2>
          <form className={styles.aboutFormBody} onSubmit={submitForm}>
            <label className={styles.aboutFormField}>
              <input
                type="text"
                inputMode="text"
                name="name"
                placeholder="Имя"
                required
              />
            </label>

            <label className={styles.aboutFormField}>
              <input
                type="email"
                inputMode="email"
                name="email"
                placeholder="Email"
                required
              />
            </label>

            <label className={styles.aboutFormField}>
              <input
                type="text"
                inputMode="text"
                name="comments"
                placeholder="Комментарий"
              />
            </label>

            <button className="aboutPageLink" type="submit">
              {submitLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
