import type { CommonType } from '@common/types';

import { useEffect, useRef } from 'react';

import { DELAY } from '@common/const';

import styles from './styles.module.scss';

const STYLE_LIST = {
  ERROR: styles.snackbarError,
  SUCCESS: styles.snackbarSuccess,
  INFO: styles.snackbarInfo,
  WARNING: styles.snackbarWarning,
};

export const Snackbar = ({
  message,
  type = 'INFO',
  delay = DELAY,
  destroy,
}: CommonType.Snackbar.Props) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (!destroy) return;

    dialogRef.current?.showModal();

    const timer = setTimeout(() => {
      dialogRef.current?.close();
      destroy();
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [destroy, delay]);

  return (
    <dialog ref={dialogRef} className={styles.snackbarDialog}>
      <h2 className={STYLE_LIST[type]}> {message}</h2>
    </dialog>
  );
};
