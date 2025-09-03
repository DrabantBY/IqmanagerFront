import { useCallback } from 'react';

import { useAppDispatch } from 'store/store';
import { showAlert } from '@common/redux';
import { DELAY } from '@common/const';

export const useShowAlert = () => {
  const dispatch = useAppDispatch();

  const showAlertSuccess = useCallback((message: string) => {
    dispatch(showAlert({ type: 'SUCCESS', message, delay: DELAY }));
  }, []);

  const showAlertError = useCallback((message: string) => {
    dispatch(showAlert({ type: 'ERROR', message, delay: DELAY }));
  }, []);

  const showAlertWarning = useCallback((message: string) => {
    dispatch(showAlert({ type: 'WARNING', message, delay: DELAY }));
  }, []);

  const showAlertInfo = useCallback((message: string) => {
    dispatch(showAlert({ type: 'INFO', message, delay: DELAY }));
  }, []);

  return { showAlertSuccess, showAlertError, showAlertWarning, showAlertInfo };
};
