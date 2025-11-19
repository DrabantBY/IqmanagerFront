import type { MouseEvent } from 'react';
import type { FavoriteType } from '@favorites/types';

import { useCallback, useState } from 'react';

import { removeFavoriteId, removeFavoriteIds } from '@common/redux';

import { useAppDispatch } from 'store/store';

export const useFavoriteState = (data: FavoriteType.Data[]) => {
  const dispatch = useAppDispatch();

  const [state, setState] = useState<FavoriteType.Data[]>(data);

  const deleteAll = useCallback(async () => {
    setState([]);
    dispatch(removeFavoriteIds());
  }, []);

  const deleteOne = useCallback(
    async (e: MouseEvent<HTMLButtonElement>, id: number) => {
      e.preventDefault();
      setState((prev) => prev.filter((item) => item.id !== id));
      dispatch(removeFavoriteId(id));
    },
    [],
  );

  return { state, deleteAll, deleteOne };
};
