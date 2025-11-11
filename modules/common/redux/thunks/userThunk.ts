import type { AuthType } from '@auth/types';

import { createAsyncThunk } from '@reduxjs/toolkit';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { showError, showSuccess, resetDialogState } from '@common/redux';

import { AuthService } from '@auth/services';

export const loadUserThunk = createAsyncThunk(
  'user/load',
  async (_, { dispatch }) => {
    try {
      const cookie = await cookieStore.get('user_role');

      if (!cookie) return;

      const user = await AuthService.user(cookie.value as ROLE_TYPE_ENUM);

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
      const { header } = await AuthService.signup(body);

      if (!header.role) {
        dispatch(showError('Не получена роль пользователя'));
        return;
      }

      await cookieStore.set(
        'user_role',
        Array.isArray(header.role) ? ROLE_TYPE_ENUM.ADMIN : header.role,
      );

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
      const { header } = await AuthService.login(body);

      if (!header.role) {
        dispatch(showError('Не получена роль пользователя'));
        return;
      }

      await cookieStore.set(
        'user_role',
        Array.isArray(header.role) ? ROLE_TYPE_ENUM.ADMIN : header.role,
      );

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

      await cookieStore.delete('user_role');
    } catch {
      dispatch(showError('Ошибка выхода из приложения'));
    }
  },
);
