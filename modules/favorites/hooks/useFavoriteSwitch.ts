import type { MouseEvent } from 'react';

import { useCallback } from 'react';

import {
  insertFavoriteId,
  removeFavoriteId,
  selectIsFavorite,
} from '@common/redux';

import { useAppSelector, useAppDispatch } from 'store/store';

export const useFavoriteSwitch = (id: number | string) => {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(id));

  const switchFavorite = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      if (isFavorite) {
        dispatch(removeFavoriteId(id));
      } else {
        dispatch(insertFavoriteId(id));
      }
    },
    [isFavorite, id],
  );

  return { isFavorite, switchFavorite };
};
