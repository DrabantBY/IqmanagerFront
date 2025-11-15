import { createAsyncThunk } from '@reduxjs/toolkit';

import { showError } from '@common/redux';

import { SearchService } from '@search/services';

export const searchThunk = createAsyncThunk(
  'search/posts',
  async (
    { s, signal }: { s: string; signal: AbortSignal | null },
    { dispatch },
  ) => {
    if (s === '') {
      return { posts: [], totalCount: 0 };
    }

    try {
      return await SearchService.fetchList({ s }, signal);
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') {
        return;
      }
      dispatch(showError('Ошибка поиска объявлений'));
    }
  },
);
