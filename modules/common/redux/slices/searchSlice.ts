import type { PayloadAction } from '@reduxjs/toolkit';
import type { PostType } from '@common/types';

import { createSlice } from '@reduxjs/toolkit';

import { searchThunk } from '@common/redux';

type SearchStateType = {
  value: string;
  total: number;
  posts: PostType.Card[];
  history: string[];
};

const initialState: SearchStateType = {
  value: '',
  total: 0,
  posts: [],
  history: [],
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    upsertSearchValue: (state, { payload }: PayloadAction<string>) => {
      state.value = payload;
    },
  },

  extraReducers: ({ addCase }) => {
    addCase(
      searchThunk.fulfilled,
      (state, { payload }: PayloadAction<PostType.List | undefined>) => {
        if (!payload) {
          return;
        }
        state.posts = payload.posts;
        state.total = payload.totalCount;
      },
    );
  },

  selectors: {
    selectSearchState: (state) => state,
  },
});

export const searchReducer = searchSlice.reducer;
export const { upsertSearchValue } = searchSlice.actions;
export const { selectSearchState } = searchSlice.selectors;
