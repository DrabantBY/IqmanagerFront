import type { CommonType } from '@common/types';

import { useCallback, useEffect, useState } from 'react';

import { CartService } from '@cart/services';
import { getLocalStorage } from '@common/utils';

export const usePostsCartState = () => {
  const [posts, setPosts] = useState<CommonType.Post[]>([]);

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

  return { posts, deletePost };
};
