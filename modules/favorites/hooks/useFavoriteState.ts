import { MouseEvent, useEffect } from 'react';
import type { FavoriteType } from '@favorites/types';

import { useCallback, useState } from 'react';

import { removeFavoriteId, removeFavoriteIds } from '@common/redux';

import { FavoritesService } from '@favorites/services';

import { useAppDispatch } from 'store/store';

export const useFavoriteState = () => {
  const dispatch = useAppDispatch();

  const [state, setState] = useState<FavoriteType.Data[]>([]);

  useEffect(() => {
    FavoritesService.loadList().then(setState).catch(console.error);
  }, []);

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
