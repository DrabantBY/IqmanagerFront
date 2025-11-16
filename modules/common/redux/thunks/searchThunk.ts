import type { SearchType } from '@search/types';

import { createAsyncThunk } from '@reduxjs/toolkit';

import { showError } from '@common/redux';

import { SearchService } from '@search/services';

export const searchThunk = createAsyncThunk(
  'search/posts',
  async (params: SearchType.Params, { dispatch }) => {
    if (params.request === '') {
      return { posts: [], totalCount: 0 };
    }

    try {
      return await SearchService.fetchList(params);
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') {
        return;
      }
      dispatch(showError('Ошибка поиска объявлений'));
    }
  },
);
