import Link from 'next/link';

import { memo } from 'react';

import styles from './styles.module.scss';

type LayoutBannerProps = {
  text: string;
  hasAction?: boolean;
};

export const LayoutBanner = memo(
  ({ text, hasAction = false }: LayoutBannerProps) => {
    return (
      <section className={styles.bannerSection}>
        <p className={styles.bannerTag}>{text}</p>

        {hasAction ? (
          <Link className={styles.bannerAction} href="/application">
            оставить заявку
          </Link>
        ) : null}
      </section>
    );
  },
);
