import type { CategoriesType } from '@categories/types';

import { createSlice } from '@reduxjs/toolkit';

import { loadMenuThunk } from '@common/redux';

const initialState: CategoriesType.Data[] = [];

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {},
  extraReducers: ({ addCase }) => {
    addCase(loadMenuThunk.fulfilled, (state, { payload }) => payload ?? state);
  },
  selectors: {
    selectMenu: (state) => state,
  },
});

export const menuReducer = menuSlice.reducer;
export const { selectMenu } = menuSlice.selectors;
