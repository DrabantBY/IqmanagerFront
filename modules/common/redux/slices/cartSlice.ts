import type { PayloadAction } from '@reduxjs/toolkit';

import { createSlice } from '@reduxjs/toolkit';

import { getLocalStorage } from '@common/utils';

const initialState = getLocalStorage<Array<string | number>>('cartIds', []);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    insertCartId: (state, { payload }: PayloadAction<number | string>) => {
      state.push(payload);
      localStorage.setItem('cartIds', JSON.stringify(state));
    },
    deleteCartId: (state, { payload }: PayloadAction<number | string>) => {
      state = state.filter((id) => id !== payload);
      localStorage.setItem('cartIds', JSON.stringify(state));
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
