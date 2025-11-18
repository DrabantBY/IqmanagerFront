import type { AuthType } from '@auth/types';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppState } from 'store/store';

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
    insertFavoriteId: (state, { payload }: PayloadAction<number | string>) => {
      state.favorites?.push(payload);
    },

    removeFavoriteIds: (state) => {
      state.favorites = [];
    },

    removeFavoriteId: (state, { payload }: PayloadAction<number | string>) => {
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
    selectUserPhone: ({ phone }) => phone,
  },
});

export const userReducer = userSlice.reducer;
export const { insertFavoriteId, removeFavoriteIds, removeFavoriteId } =
  userSlice.actions;

export const {
  selectUserState,
  selectUserRole,
  selectUserName,
  selectUserLogged,
  selectUserFavorites,
  selectUserPhone,
} = userSlice.selectors;

export const selectIsFavorite =
  (id: string | number) =>
  ({ user }: AppState) =>
    user.favorites?.includes(id);
