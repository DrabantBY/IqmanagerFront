import type { AuthType } from '@auth/types';
import type { PayloadAction } from '@reduxjs/toolkit';

import { createSlice } from '@reduxjs/toolkit';

import {
  signupUserThunk,
  loadUserThunk,
  loginUserThunk,
  logoutUserThunk,
} from '@common/redux';

const initialState: AuthType.User = {
  name: null,
  agent: false,
  favorites: [],
  blockStatus: false,
  role: null,
  region: null,
  country: null,
  city: null,
  logged: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    insertFavoriteItem: (state, { payload }: PayloadAction<number>) => {
      state.favorites?.push(payload);
    },

    removeFavoriteList: (state) => {
      state.favorites = [];
    },

    removeFavoriteItem: (state, { payload }: PayloadAction<number>) => {
      state.favorites = state.favorites?.filter((id) => id !== payload);
    },
  },
  extraReducers: ({ addCase }) => {
    (addCase(
      loadUserThunk.fulfilled,
      (state, { payload }: PayloadAction<AuthType.User | undefined>) =>
        payload ?? state,
    ),
      addCase(
        signupUserThunk.fulfilled,
        (state, { payload }: PayloadAction<AuthType.User | undefined>) =>
          payload ?? state,
      ),
      addCase(
        loginUserThunk.fulfilled,
        (state, { payload }: PayloadAction<AuthType.User | undefined>) =>
          payload ?? state,
      ),
      addCase(logoutUserThunk.fulfilled, () => initialState));
  },
  selectors: {
    selectUserState: (state) => state,
    selectUserRole: ({ role }) => role,
    selectUserLogged: ({ logged }) => logged,
    selectUserName: ({ name }) => name,
    selectUserFavorites: ({ favorites }) => favorites,
  },
});

export const userReducer = userSlice.reducer;
export const { insertFavoriteItem, removeFavoriteList, removeFavoriteItem } =
  userSlice.actions;

export const {
  selectUserState,
  selectUserRole,
  selectUserName,
  selectUserLogged,
  selectUserFavorites,
} = userSlice.selectors;
