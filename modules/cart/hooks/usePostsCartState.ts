import type { CommonType } from '@common/types';

import { useCallback, useEffect, useState } from 'react';

import { resetCartIds } from '@common/redux';
import { getLocalStorage } from '@common/utils';

import { CartService } from '@cart/services';

import { useAppDispatch } from 'store/store';

export const usePostsCartState = () => {
  const [posts, setPosts] = useState<CommonType.Post[]>([]);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const ids = getLocalStorage<Array<string | number>>('cartIds', []);
    if (ids.length === 0) return;
    CartService.loadList(ids).then(setPosts).catch(console.error);
  }, []);

  const deletePost = useCallback(
    (postId: string | number) =>
      setPosts((prevPosts) => prevPosts.filter(({ id }) => id !== postId)),
    [],
  );

  const deleteCart = useCallback(() => {
    dispatch(resetCartIds());
    setPosts(() => []);
  }, []);

  return { posts, deletePost, deleteCart };
};
