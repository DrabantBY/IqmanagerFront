import { lsBasketType } from './LSBasket';

export const checkLSBasket = () => {
  const key = 'lsBasket';
  const data = localStorage.getItem(key);
  try {
    if (!data) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    const lsBasket: lsBasketType = JSON.parse(data);
    if (typeof lsBasket !== 'object') {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!lsBasket || !lsBasket['ids']) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!Array.isArray(lsBasket['ids'])) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!lsBasket['ids']) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!Array.isArray(lsBasket['ids'])) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
  } catch (error) {
    console.log(error);
    localStorage.setItem(key, JSON.stringify({ ids: [] }));
  }
};
