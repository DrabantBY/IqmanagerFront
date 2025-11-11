import { createAsyncThunk } from '@reduxjs/toolkit';

import { showError } from '@common/redux';

import { CategoriesService } from '@categories/services';

export const loadMenuThunk = createAsyncThunk(
  'menu/load',
  async (_, { dispatch }) => {
    try {
      return await CategoriesService.loadList();
    } catch {
      dispatch(showError('Ошибка загрузки списка категорий'));
    }
  },
);
