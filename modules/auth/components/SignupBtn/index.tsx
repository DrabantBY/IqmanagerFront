import { memo } from 'react';

import { upsertDialogState } from '@common/redux';

import { useAppDispatch } from 'store/store';

import { DIALOG_TYPE_ENUM } from '@layout/enums';

import styles from './styles.module.scss';

type SignupBtnProps = {
  label: string;
  type?: DIALOG_TYPE_ENUM;
  className?: string;
};

export const SignupBtn = memo(
  ({ className, label, type = DIALOG_TYPE_ENUM.SIGN_UP }: SignupBtnProps) => {
    const dispatch = useAppDispatch();

    return (
      <button
        type="button"
        className={className || styles.signupBtn}
        onClick={(e) => {
          e.preventDefault();
          dispatch(upsertDialogState(type));
        }}
      >
        {label}
      </button>
    );
  },
);
