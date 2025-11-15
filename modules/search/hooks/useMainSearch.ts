import { ChangeEvent } from 'react';

import { useCallback } from 'react';

import { selectSearchState, upsertSearchValue } from '@common/redux';

import { useAppSelector, useAppDispatch } from 'store/store';

export const useMainSearch = () => {
  const dispatch = useAppDispatch();
  const { value, posts, total } = useAppSelector(selectSearchState);

  const onInput = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    dispatch(upsertSearchValue(e.target.value));
  }, []);

  return { posts, total, value, onInput };
};
