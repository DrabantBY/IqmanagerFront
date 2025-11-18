import { useRouter } from 'next/router';

import { memo } from 'react';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { selectUserRole } from '@common/redux';
import { useCartIds } from '@cart/hooks';

import { FavoriteBtn } from '@favorites/components';

import { useAppSelector } from 'store/store';

import CartIcon from 'public/assets/svg/cart.svg';
import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

type CartSwitchProps = {
  postId: string | number;
  callback?: (postId: string | number) => void;
};

export const CartSwitch = memo(({ postId, callback }: CartSwitchProps) => {
  const role = useAppSelector(selectUserRole);
  const { hasCart, insertId, deleteId } = useCartIds(postId, callback);
  const { push } = useRouter();

  return (
    <>
      {hasCart ? (
        <>
          <button
            className={styles.cartInsertAction}
            type="button"
            disabled={role !== null && role !== ROLE_TYPE_ENUM.CUSTOMER}
            onClick={(e) => {
              e.preventDefault();
              push('/cart');
            }}
          >
            <CartIcon width={20} height={20} /> перейти
          </button>
          <button
            className={styles.cartRemoveAction}
            type="button"
            disabled={role !== null && role !== ROLE_TYPE_ENUM.CUSTOMER}
            onClick={deleteId}
          >
            <CloseIcon width={20} height={20} />
          </button>
        </>
      ) : (
        <button
          className={styles.cartInsertAction}
          type="button"
          disabled={role !== null && role !== ROLE_TYPE_ENUM.CUSTOMER}
          onClick={insertId}
        >
          <CartIcon width={20} height={20} /> добавить
        </button>
      )}
      {role === ROLE_TYPE_ENUM.CUSTOMER ? (
        <FavoriteBtn postId={postId} />
      ) : null}
    </>
  );
});
