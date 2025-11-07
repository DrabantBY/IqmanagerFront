import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthType } from '@auth/types';

import { createSlice } from '@reduxjs/toolkit';

import { loadUserThunk, loginUserThunk, logoutUserThunk } from '@common/redux';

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
  reducers: {},
  extraReducers: ({ addCase }) => {
    (addCase(
      loadUserThunk.fulfilled,
      (_, { payload }: PayloadAction<AuthType.User | undefined>) =>
        payload ?? initialState,
    ),
      addCase(
        loginUserThunk.fulfilled,
        (_, { payload }: PayloadAction<AuthType.User | undefined>) => payload,
      ),
      addCase(logoutUserThunk.fulfilled, () => initialState));
  },
  selectors: {
    selectUserState: (state) => state,
    selectUserRole: ({ role }) => role,
    selectUserLogged: ({ logged }) => logged,
    selectUserName: ({ name }) => name,
  },
});

export const userReducer = userSlice.reducer;

export const {
  selectUserState,
  selectUserRole,
  selectUserName,
  selectUserLogged,
} = userSlice.selectors;
