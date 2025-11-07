import type { AuthType } from '@auth/types';
import type { ROLE_TYPE_ENUM } from '@common/enums';

import { createAsyncThunk } from '@reduxjs/toolkit';

import { showError, showSuccess, insertUser, resetUser } from '@common/redux';

import { SignService } from '@auth/services';
import { atobTokenJwt } from '@auth/utils';

export const loadUserThunk = createAsyncThunk(
  'user/load',
  async (_, { dispatch }) => {
    const token = localStorage.getItem('token');

    if (!token) return;

    try {
      const { role } = atobTokenJwt(token);
      const user = await SignService.user(role);
      user.logged = true;
      dispatch(insertUser(user));
    } catch {
      dispatch(showError('ошибка загрузки данных пользователя'));
    }
  },
);

export const loginUserThunk = createAsyncThunk(
  'user/login',
  async (body: AuthType.QueryBody, { dispatch }) => {
    try {
      const { message, header } = await SignService.in(body);
      localStorage.setItem('token', message.split('.')[1]);
      header.logged = true;
      dispatch(insertUser(header));
      dispatch(showSuccess(`Добро пожаловать, ${header.name}!`));
    } catch {
      dispatch(showError('Ошибка авторизации'));
    }
  },
);

export const logoutUserThunk = createAsyncThunk(
  'user/logout',
  async (role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[], { dispatch }) => {
    try {
      await SignService.out(role);
      localStorage.removeItem('token');
      dispatch(resetUser());
    } catch {
      dispatch(showError('Ошибка выхода из приложения'));
    }
  },
);
