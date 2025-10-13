import { memo } from 'react';

import { RegisterBtn, OrderBtn } from '@common/ui';

import { AppState, useAppSelector } from 'store/store';

import styles from './styles.module.scss';

type CartActionProps = {
  postId: string | number;
};

export const CartAction = memo(({ postId }: CartActionProps) => {
  const isLoggedIn = useAppSelector(
    (state: AppState) => state.header.isLoggedIn,
  );

  return isLoggedIn ? (
    <OrderBtn className={styles.cartAction} postId={postId} label="заказать" />
  ) : (
    <RegisterBtn className={styles.cartAction} label="заказать" />
  );
});
