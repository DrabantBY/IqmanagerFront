import type { ROLE_TYPE_ENUM } from '@common/enums';
import type { AuthType } from '@auth/types';

import { createAsyncThunk } from '@reduxjs/toolkit';

import { showError, showSuccess, resetDialogState } from '@common/redux';

import { AuthService } from '@auth/services';
import { atobTokenJwt } from '@auth/utils';

export const loadUserThunk = createAsyncThunk(
  'user/load',
  async (_, { dispatch }) => {
    const token = localStorage.getItem('token');

    if (!token) return;

    try {
      const { role } = atobTokenJwt(token);
      const user = await AuthService.user(role);
      user.logged = true;
      return user;
    } catch {
      dispatch(showError('Ошибка загрузки данных пользователя'));
    }
  },
);

export const signupUserThunk = createAsyncThunk(
  'user/signup',
  async (body: AuthType.SignupQueryBody, { dispatch }) => {
    try {
      const { token, header } = await AuthService.signup(body);
      localStorage.setItem('token', token.split('.')[1]);
      header.logged = true;
      dispatch(
        showSuccess(
          `Добро пожаловать, ${header.name}! Вы успешно прошли регистрацию!`,
        ),
      );
      dispatch(resetDialogState());
      return header;
    } catch {
      dispatch(showError('Ошибка регистрации'));
    }
  },
);

export const loginUserThunk = createAsyncThunk(
  'user/login',
  async (body: AuthType.LoginQueryBody, { dispatch }) => {
    try {
      const { token, header } = await AuthService.login(body);
      localStorage.setItem('token', token.split('.')[1]);
      header.logged = true;
      dispatch(showSuccess(`Добро пожаловать, ${header.name}!`));
      dispatch(resetDialogState());
      return header;
    } catch {
      dispatch(showError('Ошибка авторизации'));
    }
  },
);

export const logoutUserThunk = createAsyncThunk(
  'user/logout',
  async (role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[], { dispatch }) => {
    try {
      await AuthService.logout(role);
      localStorage.removeItem('token');
    } catch {
      dispatch(showError('Ошибка выхода из приложения'));
    }
  },
);
