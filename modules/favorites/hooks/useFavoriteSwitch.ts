import type { MouseEvent } from 'react';

import { useCallback } from 'react';

import {
  selectUserFavorites,
  insertFavoriteId,
  removeFavoriteId,
} from '@common/redux';
import { useShowAlert } from '@common/hooks';

import { FavoritesService } from '@favorites/services';

import { useAppSelector, useAppDispatch } from 'store/store';

export const useFavoriteSwitch = (id: number | string) => {
  const { showAlertSuccess, showAlertError } = useShowAlert();
  const favorites = useAppSelector(selectUserFavorites) ?? [];
  const isFavorite = favorites.includes(id);
  const dispatch = useAppDispatch();

  const insertFavorite = useCallback(async (id: string | number) => {
    try {
      dispatch(insertFavoriteId(id));
      await FavoritesService.insertOne(id);
      showAlertSuccess('Объявление добавлено в избранные');
    } catch {
      showAlertError('Ошибка добавления объявления в избранные');
    }
  }, []);

  const deleteFavorite = useCallback(async (id: string | number) => {
    try {
      dispatch(removeFavoriteId(id));
      await FavoritesService.deleteOne(id);
      showAlertSuccess('Объявление удалено из избранных');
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
