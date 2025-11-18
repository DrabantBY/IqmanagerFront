import type { MouseEvent } from 'react';

import { useCallback } from 'react';

import {
  insertFavoriteId,
  removeFavoriteId,
  selectIsFavorite,
} from '@common/redux';
import { useShowAlert } from '@common/hooks';

import { FavoritesService } from '@favorites/services';

import { useAppSelector, useAppDispatch } from 'store/store';

export const useFavoriteSwitch = (id: number | string) => {
  const { showAlertError } = useShowAlert();
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(id));

  const insertFavorite = useCallback(async (id: string | number) => {
    try {
      dispatch(insertFavoriteId(id));
      await FavoritesService.insertOne(id);
    } catch {
      showAlertError('Ошибка добавления объявления в избранные');
    }
  }, []);

  const deleteFavorite = useCallback(async (id: string | number) => {
    try {
      dispatch(removeFavoriteId(id));
      await FavoritesService.deleteOne(id);
    } catch {
      showAlertError('Ошибка удаления объявления из избранных');
    }
  }, []);

  const switchFavorite = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      if (isFavorite) {
        deleteFavorite(id);
      } else {
        insertFavorite(id);
      }
    },
    [isFavorite, id],
  );

  return { isFavorite, switchFavorite };
};
