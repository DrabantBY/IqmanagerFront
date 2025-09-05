import { useRef, useEffect, useCallback } from 'react';

import { useAppDispatch, useAppSelector } from 'store/store';

import { alertSelector, hideAlert } from '@common/redux';

import CloseIcon from 'public/assets/svg/close.svg';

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

  const callback = useCallback(() => {
    dialogRef.current!.close();
    dispatch(hideAlert());
  }, [dispatch, dialogRef, hideAlert]);

  useEffect(() => {
    if (!dialogRef.current || !value) return;

    dialogRef.current.showModal();

    const timer = setTimeout(callback, value.delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, callback]);

  return value ? (
    <dialog ref={dialogRef} className={styles.alertDialog} onClick={callback}>
      <button className={styles.alertClose} type="button">
        <CloseIcon width={32} height={32} />
      </button>
      <p
        className={STYLE_LIST[value.type]}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {value.message}
      </p>
    </dialog>
  ) : null;
};
