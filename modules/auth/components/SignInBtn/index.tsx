import { memo } from 'react';

import { upsertDialogState } from '@common/redux';

import { useAppDispatch } from 'store/store';

import { DIALOG_TYPE_ENUM } from '@layout/enums';

import styles from './styles.module.scss';

type SignInBtnProps = {
  label: string;
  className?: string;
};

export const SignInBtn = memo(({ className, label }: SignInBtnProps) => {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      className={className || styles.signUpBtn}
      onClick={() => dispatch(upsertDialogState(DIALOG_TYPE_ENUM.SIGN_IN))}
    >
      {label}
    </button>
  );
});
