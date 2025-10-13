import { memo } from 'react';

import { useCartIds } from '@common/hooks';

import CartIcon from 'public/assets/svg/cart.svg';

import styles from './styles.module.scss';

type CartSwitchProps = {
  postId: string | number;
  callback?: (postId: string | number) => void;
};

export const CartSwitch = memo(({ postId, callback }: CartSwitchProps) => {
  const { hasCart, insertId, deleteId } = useCartIds(postId, callback);

  return (
    <button
      type="button"
      className={hasCart ? styles.postCartDel : styles.postCartAdd}
      onClick={hasCart ? deleteId : insertId}
    >
      <CartIcon width={20} height={20} /> {hasCart ? 'убрать' : 'добавить'}
    </button>
  );
});
