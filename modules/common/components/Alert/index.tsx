import { useRef, useEffect, useCallback } from 'react';

import { useAppDispatch, useAppSelector } from 'store/store';

import { selectAlert, hideAlert } from '@common/redux';

import styles from './styles.module.scss';

const STYLE_LIST = {
  ERROR: styles.alertError,
  SUCCESS: styles.alertSuccess,
  INFO: styles.alertInfo,
  WARNING: styles.alertWarning,
};

export const Alert = () => {
  const alert = useAppSelector(selectAlert);
  const dispatch = useAppDispatch();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const callback = useCallback(() => {
    dialogRef.current!.close();
    dispatch(hideAlert());
  }, [dispatch, dialogRef, hideAlert]);

  useEffect(() => {
    if (!dialogRef.current || !alert) return;

    dialogRef.current.showModal();

    const timer = setTimeout(callback, alert.delay);

    return () => {
      clearTimeout(timer);
    };
  }, [alert, callback]);

  return alert ? (
    <dialog ref={dialogRef} className={styles.alertDialog} onClick={callback}>
      <p
        className={STYLE_LIST[alert.type]}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {alert.message}
      </p>
    </dialog>
  ) : null;
};
