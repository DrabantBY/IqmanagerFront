import Link from 'next/link';
import CartIcon from 'public/assets/svg/cart.svg';

import styles from './styles.module.scss';

export const CartLink = () => {
  return (
    <Link
      className={styles.cartLink}
      href="/cart"
      target="_blank"
      data-count="9+"
    >
      <CartIcon width={25} height={25} />
    </Link>
  );
};
