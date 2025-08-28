import { AboutImage } from '@about/components';

import styles from './styles.module.scss';

type AboutFormProps = {
  title: string;
  srcImage: string;
  submitLabel: string;
};

export const AboutForm = ({ title, srcImage, submitLabel }: AboutFormProps) => {
  return (
    <div className={`${styles.aboutFormShell} __container`}>
      <AboutImage srcImage={srcImage} />

      <div className={styles.aboutFormContainer}>
        <h2 className={styles.aboutFormTitle}>{title}</h2>
        <form className={styles.aboutFormBody}>
          <label>
            <input
              className={styles.aboutFormInput}
              type="text"
              inputMode="text"
              name="name"
              placeholder="Имя"
            />
          </label>

          <label>
            <input
              className={styles.aboutFormInput}
              type="email"
              inputMode="email"
              name="email"
              placeholder="Email"
            />
          </label>

          <label>
            <input
              className={styles.aboutFormInput}
              type="text"
              inputMode="text"
              name="description"
              placeholder="Описание"
            />
          </label>

          <button className={styles.aboutFormSubmit} type="submit">
            {submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
};
