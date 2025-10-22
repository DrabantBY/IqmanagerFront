import Link from 'next/link';

import styles from './styles.module.scss';

export const ChildrenBanner = () => {
  return (
    <section className={styles.bannerSection}>
      <p className={styles.bannerTag}>
        Хотите детский праздник, о котором говорят все?
      </p>

      <h2 className={styles.bannerTitle}>
        Праздник под ключ
        <span>+ оформление шариками в подарок!</span>
      </h2>

      <p className={styles.bannerSubtitle}>
        Поможем организовать праздник мечты любого ребенка на любой бюджет!
      </p>

      <Link className={styles.bannerAction} href="/application">
        оставить заявку
      </Link>
    </section>
  );
};
