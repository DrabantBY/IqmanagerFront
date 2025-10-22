import Link from 'next/link';

import CakeIcon from 'public/assets/banners/cake.svg';
import TimeIcon from 'public/assets/banners/time.svg';

import styles from './styles.module.scss';

export const FamilyBanner = () => {
  return (
    <section className={styles.bannerSection}>
      <p className={styles.bannerTag}>
        Организуем незабываемый праздник для вас
      </p>

      <h2 className={styles.bannerTitle}>
        <CakeIcon />
        <span>
          1000+
          <span>детских праздников</span>
        </span>
      </h2>

      <h2 className={styles.bannerTitle}>
        <TimeIcon />
        <span>
          15+лет
          <span>проводим праздники</span>
        </span>
      </h2>

      <Link className={styles.bannerAction} href="/application">
        оставить заявку
      </Link>
    </section>
  );
};
