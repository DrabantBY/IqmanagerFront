import type { CommonType } from '@common/types';

import { useCallback } from 'react';

import { useAppDispatch } from 'store/store';
import { showAlert } from '@common/redux';

export const useShowAlert = () => {
  const dispatch = useAppDispatch();

  return useCallback((value: CommonType.Alert) => {
    dispatch(showAlert(value));
  }, []);
};
