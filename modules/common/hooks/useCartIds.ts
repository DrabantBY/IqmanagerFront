import type { MouseEvent } from 'react';

import { useCallback, useState } from 'react';

import { insertCartId, deleteCartId } from '@common/redux';
import { getLocalStorage } from '@common/utils';

import { useAppDispatch } from 'store/store';

export const useCartIds = (postId: string | number) => {
  const [hasCart, setHasCart] = useState<boolean>(() =>
    getLocalStorage<Array<string | number>>('cartIds', []).includes(postId),
  );

  const dispatch = useAppDispatch();

  const insertId = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      dispatch(insertCartId(postId));
      setHasCart((prevState) => !prevState);
    },
    [postId, dispatch],
  );

  const deleteId = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      dispatch(deleteCartId(postId));
      setHasCart((prevState) => !prevState);
    },
    [postId, dispatch],
  );

  return { hasCart, insertId, deleteId };
};
