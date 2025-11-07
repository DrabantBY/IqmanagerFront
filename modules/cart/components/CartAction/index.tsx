import type { MouseEvent } from 'react';

import { memo } from 'react';

import { OrderBtn } from '@common/ui';
import { SignupBtn } from '@auth/components';
import { AppState, useAppSelector } from 'store/store';

import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

type CartActionProps = {
  postId: string | number;
  deletePost: (
    e: MouseEvent<HTMLButtonElement>,
    postId: string | number,
  ) => void;
};

export const CartAction = memo(({ postId, deletePost }: CartActionProps) => {
  const isLoggedIn = useAppSelector(
    (state: AppState) => state.header.isLoggedIn,
  );

  return (
    <>
      {isLoggedIn ? (
        <OrderBtn
          className={styles.cartAction}
          postId={postId}
          label="заказать"
        />
      ) : (
        <SignupBtn className={styles.cartAction} label="заказать" />
      )}
      <button
        className={styles.cartActionDel}
        type="button"
        onClick={(e) => deletePost(e, postId)}
      >
        <CloseIcon width={20} height={20} />
      </button>
    </>
  );
});
