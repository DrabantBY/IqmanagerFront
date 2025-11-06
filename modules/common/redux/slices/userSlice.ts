import type { PayloadAction } from '@reduxjs/toolkit';
import type { CommonType } from '@common/types';

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { SignService } from '@auth/services';
import { atobTokenJwt } from '@common/utils';

const initialState: CommonType.User = {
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

export const loadUserThunk = createAsyncThunk('user/load', async () => {
  const token = localStorage.getItem('token');
  if (!token) return initialState;
  const { role } = atobTokenJwt(token);
  const user = await SignService.user(role);
  user.logged = true;
  return user;
});

export const logoutUserThunk = createAsyncThunk('user/logout', async () => {
  await SignService.out();
  localStorage.removeItem('token');
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    upsertUser: (
      state,
      { payload }: PayloadAction<Partial<CommonType.User>>,
    ) => ({ ...state, ...payload }),
    resetUser: () => initialState,
  },

  extraReducers: (builder) => {
    builder.addCase(loadUserThunk.fulfilled, (_, { payload }) => {
      return payload;
    });

    builder.addCase(logoutUserThunk.fulfilled, () => {
      return initialState;
    });
  },

  selectors: {
    selectUserState: (state) => state,
    selectUserRole: ({ role }) => role,
    selectUserLogged: ({ logged }) => logged,
    selectUserName: ({ name }) => name,
  },
});

export const userReducer = userSlice.reducer;
export const { upsertUser, resetUser } = userSlice.actions;
export const {
  selectUserState,
  selectUserRole,
  selectUserName,
  selectUserLogged,
} = userSlice.selectors;
