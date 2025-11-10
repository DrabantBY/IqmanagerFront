import type { PayloadAction } from '@reduxjs/toolkit';

import { createSlice } from '@reduxjs/toolkit';

import { getLocalStorage } from '@common/utils';

const initialState = getLocalStorage<Array<string | number>>('cartIds', []);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    insertCartId: (state, { payload }: PayloadAction<number | string>) => {
      const newCartIds = [...state, payload];
      localStorage.setItem('cartIds', JSON.stringify(newCartIds));
      return newCartIds;
    },
    deleteCartId: (state, { payload }: PayloadAction<number | string>) => {
      const newCartIds = state.filter((id) => id !== payload);
      localStorage.setItem('cartIds', JSON.stringify(newCartIds));
      return newCartIds;
    },

    resetCartIds: () => {
      localStorage.removeItem('cartIds');
      return [];
    },
  },

  selectors: {
    selectCartIds: (state) => state,
  },
});

export const cartReducer = cartSlice.reducer;
export const { insertCartId, deleteCartId, resetCartIds } = cartSlice.actions;
export const { selectCartIds } = cartSlice.selectors;
