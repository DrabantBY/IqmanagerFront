import { useCallback } from 'react';

import { showSuccess, showInfo, showError, showWarning } from '@common/redux';

import { useAppDispatch } from 'store/store';

export const useShowAlert = () => {
  const dispatch = useAppDispatch();

  const showAlertSuccess = useCallback((message: string) => {
    dispatch(showSuccess(message));
  }, []);

  const showAlertInfo = useCallback((message: string) => {
    dispatch(showInfo(message));
  }, []);

  const showAlertError = useCallback((message: string) => {
    dispatch(showError(message));
  }, []);

  const showAlertWarning = useCallback((message: string) => {
    dispatch(showWarning(message));
  }, []);

  return { showAlertSuccess, showAlertError, showAlertWarning, showAlertInfo };
};
