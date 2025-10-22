import Link from 'next/link';

import styles from './styles.module.scss';

export const ChecklistBanner = () => {
  return (
    <section className={styles.bannerSection}>
      <p className={styles.bannerTag}>Хотите праздник без суеты и забот?</p>

      <h2 className={styles.bannerTitle}>
        памятка-чеклист
        <span>бесплатно и всегда под рукой</span>
      </h2>

      <p className={styles.bannerSubtitle}>
        Внутри — список всего, что нужно учесть, чтобы праздник стал мечтой для
        вашего ребёнка
      </p>

      <Link className={styles.bannerAction} href="/application">
        получить
      </Link>
    </section>
  );
};
