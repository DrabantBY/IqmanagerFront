import { isServer } from '../../utils/isServer';
import { lsFavoritesType } from './checkLSFavorites';

export const useLSFavorites = () => {
  return { getLsFavoritesIds, setLsFavoritesIds };
};

export const setLsFavoritesIds = (ids: number[]) => {
  if (isServer) {
    return;
  }
  localStorage.setItem(
    'lsFavorites',
    JSON.stringify({
      ids: ids,
    }),
  );
};

export const getLsFavoritesIds = () => {
  if (isServer) {
    return [];
  }
  const key = 'lsFavorites';

  const data = localStorage.getItem(key);
  try {
    let favorites: lsFavoritesType = {
      ids: [],
    };
    if (data) {
      favorites = JSON.parse(data);
    } else {
      localStorage.setItem(key, JSON.stringify(favorites));
    }

    return favorites.ids;
  } catch (error) {
    console.log(error);
  }
};

export const clearLSFavorites = () => {
  const key = 'lsFavorites';
  try {
    localStorage.setItem(key, JSON.stringify({ ids: [] }));
  } catch (error) {
    console.log(error);
  }
};
