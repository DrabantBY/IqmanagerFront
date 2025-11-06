import { memo } from 'react';

import { DialogModalShell } from '@common/ui';
import { SignInFormik } from '@auth/components';

import styles from './styles.module.scss';

type SignInBtnProps = {
  label: string;
  className?: string;
};

export const SignInBtn = memo(({ className, label }: SignInBtnProps) => {
  return (
    <DialogModalShell
      title="Авторизация"
      openButton={(openDialog) => (
        <button
          type="button"
          className={className || styles.signUpBtn}
          onClick={openDialog}
        >
          {label}
        </button>
      )}
    >
      {() => <SignInFormik />}
    </DialogModalShell>
  );
});
