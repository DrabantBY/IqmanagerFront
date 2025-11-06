import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthType } from '@auth/types';
import type { ROLE_TYPE_ENUM } from '@common/enums';

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { SignService } from '@auth/services';
import { atobTokenJwt } from '@auth/utils';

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

export const loadUserThunk = createAsyncThunk('user/load', async () => {
  const token = localStorage.getItem('token');
  if (!token) return initialState;
  const { role } = atobTokenJwt(token);
  const user = await SignService.user(role);
  user.logged = true;
  return user;
});

export const loginUserThunk = createAsyncThunk(
  'user/login',
  async (args: { role: ROLE_TYPE_ENUM; body: AuthType.QueryBody }) => {
    const { message, ...data } = await SignService.in(args.role, args.body);
    localStorage.setItem('token', message!);
    data.logged = true;
    return data;
  },
);

export const logoutUserThunk = createAsyncThunk(
  'user/logout',
  async (role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) => {
    await SignService.out(role);
    localStorage.removeItem('token');
  },
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    upsertUser: (
      state,
      { payload }: PayloadAction<Partial<AuthType.User>>,
    ) => ({ ...state, ...payload }),
    resetUser: () => initialState,
  },

  extraReducers: (builder) => {
    builder.addCase(loadUserThunk.fulfilled, (_, { payload }) => payload);

    builder.addCase(loginUserThunk.fulfilled, (_, { payload }) => payload);

    builder.addCase(logoutUserThunk.fulfilled, () => initialState);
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
