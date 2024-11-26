export type lsFavoritesType = {
  ids: number[];
};

export const checkLSFavorites = () => {
  const key = 'lsFavorites';
  const data = localStorage.getItem(key);
  try {
    if (!data) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    const lsFavorites: lsFavoritesType = JSON.parse(data);
    if (typeof lsFavorites !== 'object') {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!lsFavorites || !lsFavorites['ids']) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!Array.isArray(lsFavorites['ids'])) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!lsFavorites['ids']) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
    if (!Array.isArray(lsFavorites['ids'])) {
      localStorage.setItem(key, JSON.stringify({ ids: [] }));
      return;
    }
  } catch (error) {
    console.log(error);
    localStorage.setItem(key, JSON.stringify({ ids: [] }));
  }
};

// export const checkLSFavorites = () => {
//   const key = "lsFavorites";
//   const lsFavorites = localStorage.getItem(key);
//   if (!lsFavorites) {
//     localStorage.setItem(key, JSON.stringify({ ids: [] }));
//   }
// };
