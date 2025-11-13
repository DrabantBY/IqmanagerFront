import { memo } from 'react';

import { upsertDialogState } from '@common/redux';

import { useAppDispatch } from 'store/store';

import { DIALOG_TYPE_ENUM } from '@layout/enums';

import styles from './styles.module.scss';

type DialogBtnProps = {
  label: string;
  type?: DIALOG_TYPE_ENUM;
  className?: string;
};

export const DialogBtn = memo(
  ({ className, label, type = DIALOG_TYPE_ENUM.SIGN_UP }: DialogBtnProps) => {
    const dispatch = useAppDispatch();

    return (
      <button
        type="button"
        className={className || styles.dialogBtn}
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
