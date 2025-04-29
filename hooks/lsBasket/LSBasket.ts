import { checkLSBasket } from './checkLSBasket';
const key = 'lsBasket';

export type lsBasketType = {
  ids: number[];
};

export const getLSBasketIds = () => {
  try {
    checkLSBasket();
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const lsBasket: lsBasketType = JSON.parse(raw);
    return lsBasket.ids;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const addLSOrderElement = (id: number) => {
  try {
    checkLSBasket();
    const raw = localStorage.getItem(key);
    if (!raw) return;
    const lsBasket: lsBasketType = JSON.parse(raw);
    if (!lsBasket.ids.includes(id)) {
      const newBasket: lsBasketType = { ids: [...lsBasket.ids, id] };
      localStorage.setItem(key, JSON.stringify(newBasket));
    }
  } catch (error) {
    console.log(error);
  }
};

export const removeLSOrderElement = (id: number) => {
  try {
    checkLSBasket();
    const raw = localStorage.getItem(key);
    if (!raw) return;
    const lsBasket: lsBasketType = JSON.parse(raw);
    const newBasket: lsBasketType = {
      ids: lsBasket.ids.filter((item) => item !== id),
    };
    localStorage.setItem(key, JSON.stringify(newBasket));
  } catch (error) {
    console.log(error);
  }
};

export const clearLSBasket = () => {
  try {
    const newBasket: lsBasketType = { ids: [] };
    localStorage.setItem(key, JSON.stringify(newBasket));
  } catch (e) {
    console.log(e);
  }
};
