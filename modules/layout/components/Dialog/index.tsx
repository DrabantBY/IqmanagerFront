import { useRef, useEffect } from 'react';

import { selectDialogType, resetDialogState } from '@common/redux';

import { DIALOG_TYPE_ENUM } from '@layout/enums';

import { LoginFormik, SignupFormik } from '@auth/components';

import { useAppDispatch, useAppSelector } from 'store/store';

import CloseSvg from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

export const Dialog = () => {
  const type = useAppSelector(selectDialogType);
  const dispatch = useAppDispatch();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (!dialogRef.current || !type) return;
    dialogRef.current.showModal();
  }, [type]);

  return type ? (
    <dialog ref={dialogRef} className={styles.dialogShell}>
      <h2 className={styles.dialogTitle}>
        {type === DIALOG_TYPE_ENUM.SIGN_IN ? 'Авторизация' : null}
        {type === DIALOG_TYPE_ENUM.SIGN_UP ? 'Регистрация' : null}
        <button
          type="button"
          onClick={() => {
            dialogRef.current!.close();
            dispatch(resetDialogState());
          }}
        >
          <CloseSvg width={24} height={24} />
        </button>
      </h2>
      {type === DIALOG_TYPE_ENUM.SIGN_IN ? <LoginFormik /> : null}
      {type === DIALOG_TYPE_ENUM.SIGN_UP ? <SignupFormik /> : null}
    </dialog>
  ) : null;
};
