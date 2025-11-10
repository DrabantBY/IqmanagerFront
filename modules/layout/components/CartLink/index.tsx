import Link from 'next/link';

import { selectCartIds } from '@common/redux';

import { useAppSelector } from 'store/store';

import CartIcon from 'public/assets/svg/cart.svg';

import styles from './styles.module.scss';

export const CartLink = () => {
  const cartIds = useAppSelector(selectCartIds);

  return (
    <Link
      className={styles.cartLink}
      href="/cart"
      target="_blank"
      data-count={cartIds.length}
    >
      <CartIcon width={28} height={28} />
    </Link>
  );
};
