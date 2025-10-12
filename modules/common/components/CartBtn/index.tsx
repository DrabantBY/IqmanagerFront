import { memo } from 'react';

import { useCartIds } from '@common/hooks';

import CartIcon from 'public/assets/svg/cart.svg';

import styles from './styles.module.scss';

type CartBtnProps = {
  postId: string | number;
};

export const CartBtn = memo(({ postId }: CartBtnProps) => {
  const { hasCart, insertId, deleteId } = useCartIds(postId);

  return (
    <button
      type="button"
      className={hasCart ? styles.postCardBtnDel : styles.postCardBtnAdd}
      onClick={hasCart ? deleteId : insertId}
    >
      <CartIcon width={20} height={20} /> {hasCart ? 'убрать' : 'добавить'}
    </button>
  );
});
