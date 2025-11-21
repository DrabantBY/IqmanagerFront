import { useRef, useEffect, useCallback } from 'react';

import { selectDialogType, resetDialogState } from '@common/redux';

import { DIALOG_HEADERS } from '@layout/const';
import { DIALOG_TYPE_ENUM } from '@layout/enums';

import { LoginFormik, ResetFormik, SignupFormik } from '@auth/components';
import { OrderSuccess } from '@orders/components';
import { MainSearch } from '@search/components';

import { useAppDispatch, useAppSelector } from 'store/store';

import CloseSvg from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

export const Dialog = () => {
  const type = useAppSelector(selectDialogType);
  const dispatch = useAppDispatch();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeDialog = useCallback(() => {
    dialogRef.current!.close();
    dispatch(resetDialogState());
  }, []);

  useEffect(() => {
    if (!dialogRef.current || !type) return;
    dialogRef.current.showModal();
  }, [type]);

  return type ? (
    <dialog ref={dialogRef} className={styles.dialogShell}>
      <h2 className={styles.dialogTitle}>
        {DIALOG_HEADERS[type] ?? null}

        <button type="button" onClick={closeDialog}>
          <CloseSvg width={24} height={24} />
        </button>
      </h2>
      {type === DIALOG_TYPE_ENUM.SIGN_IN ? <LoginFormik /> : null}
      {type === DIALOG_TYPE_ENUM.SIGN_UP ? <SignupFormik /> : null}
      {type === DIALOG_TYPE_ENUM.RESET ? <ResetFormik /> : null}
      {type === DIALOG_TYPE_ENUM.SEARCH ? (
        <MainSearch callback={closeDialog} />
      ) : null}
      {type === DIALOG_TYPE_ENUM.ORDER ? (
        <OrderSuccess callback={closeDialog} />
      ) : null}
    </dialog>
  ) : null;
};
