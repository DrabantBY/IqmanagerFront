import type { MouseEvent } from 'react';

import { memo } from 'react';

import { OrderBtn } from '@common/ui';
import { DialogBtn } from '@layout/components';
import { useAppSelector } from 'store/store';

import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';
import { selectUserLogged } from '@common/redux';

type CartActionProps = {
  postId: string | number;
  deletePost: (
    e: MouseEvent<HTMLButtonElement>,
    postId: string | number,
  ) => void;
};

export const CartAction = memo(({ postId, deletePost }: CartActionProps) => {
  const logged = useAppSelector(selectUserLogged);

  return (
    <>
      {logged ? (
        <OrderBtn
          className={styles.cartAction}
          postId={postId}
          label="заказать"
        />
      ) : (
        <DialogBtn className={styles.cartAction} label="заказать" />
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
