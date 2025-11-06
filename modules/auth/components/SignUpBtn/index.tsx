import type { MouseEvent } from 'react';

import { memo } from 'react';

import { useScreenSize } from '@common/hooks';
import { useAppDispatch } from 'store/store';
import { toggleModalOn } from 'store/Modal/modalSlice';

import { useAvatarDrawerActions } from '../../../../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

import styles from './styles.module.scss';

type SignUpBtnProps = {
  label: string;
  className?: string;
  popoverTarget?: string;
  popoverTargetAction?: 'hide' | 'toggle' | 'show';
};

export const SignUpBtn = memo(
  ({ className, label, ...other }: SignUpBtnProps) => {
    const dispatch = useAppDispatch();

    const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

    const isMobile = useScreenSize();

    const openForm = (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      if (isMobile) {
        setDrawerChildren('REGISTER');
        setIsDrawerOpen(true);
      } else {
        dispatch(toggleModalOn('REGISTER'));
      }
    };

    return (
      <button
        type="button"
        className={className || styles.signUpBtn}
        {...other}
        onClick={openForm}
      >
        {label}
      </button>
    );
  },
);
