import { useRouter } from 'next/router';

import { memo } from 'react';

import { useCartIds } from '@common/hooks';

import CartIcon from 'public/assets/svg/cart.svg';
import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';
import { FavoriteBtn } from '@favorites/components';

type CartSwitchProps = {
  postId: string | number;
  callback?: (postId: string | number) => void;
};

export const CartSwitch = memo(({ postId, callback }: CartSwitchProps) => {
  const { hasCart, insertId, deleteId } = useCartIds(postId, callback);
  const { push } = useRouter();

  return (
    <>
      {hasCart ? (
        <button
          className={styles.postCartAdd}
          onClick={(e) => {
            e.preventDefault();
            push('/cart');
          }}
        >
          <CartIcon width={20} height={20} /> перейти
        </button>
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
      <FavoriteBtn postId={postId as number} />
    </>
  );
});
