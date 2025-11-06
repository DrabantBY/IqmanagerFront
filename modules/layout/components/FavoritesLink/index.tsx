import { memo } from 'react';

import styles from './styles.module.scss';
import Link from 'next/link';

import HeartIcon from 'public/assets/svg/heart.svg';

type FavoritesLinkProps = {
  size?: number;
};

export const FavoritesLink = memo(({ size = 0 }: FavoritesLinkProps) => {
  return (
    <Link
      className={styles.favoritesLink}
      href="/office?section=favorites"
      target="_blank"
      data-count={size}
    >
      <HeartIcon width={28} height={28} />
    </Link>
  );
});
