import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthType } from '@auth/types';

import { createSlice } from '@reduxjs/toolkit';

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
    insertUser: (_, { payload }: PayloadAction<AuthType.User>) => payload,
    resetUser: () => initialState,
  },

  selectors: {
    selectUserState: (state) => state,
    selectUserRole: ({ role }) => role,
    selectUserLogged: ({ logged }) => logged,
    selectUserName: ({ name }) => name,
  },
});

export const userReducer = userSlice.reducer;
export const { insertUser, resetUser } = userSlice.actions;
export const {
  selectUserState,
  selectUserRole,
  selectUserName,
  selectUserLogged,
} = userSlice.selectors;
