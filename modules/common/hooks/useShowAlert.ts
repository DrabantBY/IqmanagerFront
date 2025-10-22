import { useCallback } from 'react';

import { ALERT_DELAY } from '@common/const';
import { showAlert } from '@common/redux';

import { useAppDispatch } from 'store/store';

export const useShowAlert = () => {
  const dispatch = useAppDispatch();

  const showAlertSuccess = useCallback((message: string) => {
    dispatch(showAlert({ type: 'SUCCESS', message, delay: ALERT_DELAY }));
  }, []);

  const showAlertError = useCallback((message: string) => {
    dispatch(showAlert({ type: 'ERROR', message, delay: ALERT_DELAY }));
  }, []);

  const showAlertWarning = useCallback((message: string) => {
    dispatch(showAlert({ type: 'WARNING', message, delay: ALERT_DELAY }));
  }, []);

  const showAlertInfo = useCallback((message: string) => {
    dispatch(showAlert({ type: 'INFO', message, delay: ALERT_DELAY }));
  }, []);

  return { showAlertSuccess, showAlertError, showAlertWarning, showAlertInfo };
};
