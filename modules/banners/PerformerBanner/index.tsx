import Link from 'next/link';

import styles from './styles.module.scss';

export const PerformerBanner = () => {
  return (
    <section className={styles.bannerSection}>
      <p className={styles.bannerTag}>
        Открыты к новым знакомствам и сотрудничеству
      </p>

      <h2 className={styles.bannerTitle}>
        вы исполнитель?
        <span>вместе сделаем праздники ярче!</span>
      </h2>

      <p className={styles.bannerSubtitle}>Жмите кнопку — обсудим детали</p>

      <Link className={styles.bannerAction} href="/application">
        оставить заявку
      </Link>
    </section>
  );
};
