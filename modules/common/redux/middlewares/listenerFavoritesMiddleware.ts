import { createListenerMiddleware } from '@reduxjs/toolkit';

import {
  insertFavoriteId,
  removeFavoriteId,
  removeFavoriteIds,
} from '@common/redux';

import { FavoritesService } from '@favorites/services';

import { AppDispatch, AppState } from 'store/store';

type FavoritesExtraApi = {
  favoritesService: typeof FavoritesService;
};

export const listenerFavoritesMiddleware = createListenerMiddleware({
  extra: { favoritesService: FavoritesService },
});

listenerFavoritesMiddleware.startListening.withTypes<
  AppState,
  AppDispatch,
  FavoritesExtraApi
>()({
  predicate: ({ type }) =>
    type === insertFavoriteId.type ||
    type === removeFavoriteId.type ||
    type === removeFavoriteIds.type,
  effect: async (
    {
      payload,
      type,
    }: ReturnType<
      | typeof insertFavoriteId
      | typeof removeFavoriteIds
      | typeof removeFavoriteId
    >,
    { extra },
  ) => {
    if (type === insertFavoriteId.type) {
      await extra.favoritesService.insertOne(payload);
      return;
    }

    if (type === removeFavoriteId.type) {
      await extra.favoritesService.deleteOne(payload);
      return;
    }

    await extra.favoritesService.deleteList();
  },
});
