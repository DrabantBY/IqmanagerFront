import { AboutImage } from '@about/components';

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
  return (
    <section id={id} className={styles.aboutFormShell}>
      <div className="__container">
        <AboutImage srcImage={srcImage} />

        <div className={styles.aboutFormContainer}>
          <h2 className="aboutPageTitle">{title}</h2>
          <form className={styles.aboutFormBody}>
            <label className={styles.aboutFormField}>
              <input
                type="text"
                inputMode="text"
                name="name"
                placeholder="Имя"
              />
            </label>

            <label className={styles.aboutFormField}>
              <input
                type="email"
                inputMode="email"
                name="email"
                placeholder="Email"
              />
            </label>

            <label className={styles.aboutFormField}>
              <input
                type="text"
                inputMode="text"
                name="comment"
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
