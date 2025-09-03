import { useRef, useEffect } from 'react';

import { useAppDispatch, useAppSelector } from 'store/store';

import { alertSelector, hideAlert } from '@common/redux';

import styles from './styles.module.scss';

const STYLE_LIST = {
  ERROR: styles.alertError,
  SUCCESS: styles.alertSuccess,
  INFO: styles.alertInfo,
  WARNING: styles.alertWarning,
};

export const Alert = () => {
  const { value } = useAppSelector(alertSelector);
  const dispatch = useAppDispatch();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (!dialogRef.current || !value) return;

    dialogRef.current.showModal();

    const timer = setTimeout(() => {
      dialogRef.current!.close();
      dispatch(hideAlert());
    }, value.delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value]);

  return value ? (
    <dialog ref={dialogRef} className={styles.alertDialog}>
      <h2 className={STYLE_LIST[value.type]}>{value.message}</h2>
    </dialog>
  ) : null;
};
