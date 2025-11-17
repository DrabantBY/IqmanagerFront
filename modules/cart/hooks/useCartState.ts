import type { MouseEvent } from 'react';
import type { PostType } from '@common/types';

import { useCallback, useEffect, useState } from 'react';

import { resetCartIds, deleteCartId, selectUserRole } from '@common/redux';
import { getLocalStorage } from '@common/utils';

import { CartService } from '@cart/services';

import { useAppDispatch, useAppSelector } from 'store/store';

export const useCartState = () => {
  const dispatch = useAppDispatch();

  const role = useAppSelector(selectUserRole);

  const [cart, setCart] = useState<PostType.Card[]>([]);

  useEffect(() => {
    const ids = getLocalStorage<Array<string | number>>('cartIds', []);
    if (ids.length === 0) return;
    CartService.loadList(ids).then(setCart).catch(console.error);
  }, []);

  const deleteAll = useCallback(() => {
    dispatch(resetCartIds());
    setCart(() => []);
  }, []);

  const deleteItem = useCallback(
    (e: MouseEvent<HTMLButtonElement>, postId: string | number) => {
      e.preventDefault();
      dispatch(deleteCartId(postId));
      setCart((prev) => prev.filter(({ id }) => id !== postId));
    },
    [],
  );

  return { cart, role, deleteItem, deleteAll };
};
