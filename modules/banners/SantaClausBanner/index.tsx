import Link from 'next/link';

import styles from './styles.module.scss';

export const SantaClausBanner = () => {
  return (
    <section className={styles.bannerSection}>
      <p className={styles.bannerTag}>
        Готовь сани летом, а новогодний праздник — осенью!
      </p>

      <h2 className={styles.bannerTitle}>Самое время пригласить Деда Мороза</h2>

      <Link className={styles.bannerAction} href="/application">
        оставить заявку
      </Link>
    </section>
  );
};
