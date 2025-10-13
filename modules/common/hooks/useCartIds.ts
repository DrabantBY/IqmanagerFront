import type { MouseEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';

import { insertCartId, deleteCartId } from '@common/redux';
import { getLocalStorage } from '@common/utils';

import { useAppDispatch } from 'store/store';

export const useCartIds = (
  postId: string | number,
  callback?: (postId: string | number) => void,
) => {
  const [hasCart, setHasCart] = useState<boolean>(false);

  useEffect(() => {
    const hasPostId = getLocalStorage<Array<string | number>>(
      'cartIds',
      [],
    ).includes(postId);
    if (!hasPostId) return;
    setHasCart(hasPostId);
  }, [postId]);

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
      if (callback) callback(postId);
      else setHasCart((prevState) => !prevState);
    },
    [postId, dispatch, callback],
  );

  return { hasCart, insertId, deleteId };
};
