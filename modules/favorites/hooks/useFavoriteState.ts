import type { MouseEvent } from 'react';
import type { FavoriteType } from '@favorites/types';

import { useCallback, useState } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';
import { removeFavoriteItem, removeFavoriteList } from '@common/redux';

import { FavoritesService } from '@favorites/services';

import { useAppDispatch } from 'store/store';

export const useFavoriteState = (data: FavoriteType.Data[]) => {
  const dispatch = useAppDispatch();
  const { showAlertError } = useShowAlert();

  const [state, setState] = useState<FavoriteType.Data[]>(data);

  const deleteAll = useCallback(async () => {
    try {
      await FavoritesService.deleteList();
      dispatch(removeFavoriteList());
      setState([]);
    } catch {
      showAlertError(ALERT_MESSAGES.DELETE_ERROR);
    }
  }, []);

  const deleteOne = useCallback(
    async (e: MouseEvent<HTMLButtonElement>, id: number) => {
      e.preventDefault();

      try {
        await FavoritesService.deleteOne(id);
        dispatch(removeFavoriteItem(id));
        setState((prev) => prev.filter((item) => item.id !== id));
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [],
  );

  return { state, deleteAll, deleteOne };
};
