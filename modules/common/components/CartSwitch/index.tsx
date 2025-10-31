import Link from 'next/link';

import { memo } from 'react';

import { useCartIds } from '@common/hooks';

import CartIcon from 'public/assets/svg/cart.svg';
import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

type CartSwitchProps = {
  postId: string | number;
  callback?: (postId: string | number) => void;
};

export const CartSwitch = memo(({ postId, callback }: CartSwitchProps) => {
  const { hasCart, insertId, deleteId } = useCartIds(postId, callback);

  return (
    <>
      {hasCart ? (
        <Link className={styles.postCartAdd} href="/cart">
          <CartIcon width={20} height={20} /> перейти
        </Link>
      ) : (
        <button type="button" className={styles.postCartAdd} onClick={insertId}>
          <CartIcon width={20} height={20} /> добавить
        </button>
      )}

      {!hasCart ? null : (
        <button className={styles.postCartDel} type="button" onClick={deleteId}>
          <CloseIcon width={20} height={20} />
        </button>
      )}
    </>
  );
});
