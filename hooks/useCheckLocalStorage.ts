import { isServer } from '../utils/isServer';
import { checkLSBasket } from './lsBasket/checkLSBasket';
import { checkLSFavorites } from './lsFavorites/checkLSFavorites';

export const checkLocalStorage = () => {
  if (isServer) {
    return;
  }
  checkLSFavorites();
  checkLSBasket();
  checkLSLocation();
  checkLSLanguage;
};

export const checkLSLocation = () => {
  try {
    const key = 'lsLocation';
    const lsLocation = localStorage.getItem(key);
    if (!lsLocation) {
      localStorage.setItem(key, JSON.stringify({}));
    }
  } catch (error) {
    console.log(error);
  }
};

export const checkLSLanguage = () => {
  try {
    const key = 'lsLanguage';
    const lsLanguage = localStorage.getItem(key);
    if (!lsLanguage) {
      localStorage.setItem(key, JSON.stringify(''));
    }
  } catch (error) {
    console.log(error);
  }
};
