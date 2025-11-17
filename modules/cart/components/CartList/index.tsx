import { OrderBtn } from '@common/ui';
import { NoData, PostCard } from '@common/components';

import { DialogBtn } from '@layout/components';

import { useCartState } from '@cart/hooks';

import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

export const CartList = () => {
  const { cart, role, deleteItem, deleteAll } = useCartState();

  return cart.length > 0 ? (
    <>
      <div className={styles.cartHeader}>
        <h1 className={styles.cartTitle} data-count={cart.length}>
          Корзина
        </h1>
        <button className={styles.cartClear} type="button" onClick={deleteAll}>
          Очистить корзину
        </button>
      </div>

      <ul className={styles.cartList}>
        {cart.map((post) => (
          <PostCard key={post.id} post={post}>
            {role === null ? (
              <DialogBtn className={styles.cartOrderAction} label="заказать" />
            ) : (
              <OrderBtn
                className={styles.cartOrderAction}
                postId={post.id}
                label="заказать"
              />
            )}

            <button
              className={styles.cartRemoveAction}
              type="button"
              onClick={(e) => deleteItem(e, post.id)}
            >
              <CloseIcon width={20} height={20} />
            </button>
          </PostCard>
        ))}
      </ul>
    </>
  ) : (
    <NoData />
  );
};
