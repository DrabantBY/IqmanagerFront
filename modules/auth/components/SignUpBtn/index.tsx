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
  type?: 'LOGIN' | 'REGISTER';
  callback?: () => void;
};

export const SignUpBtn = memo(
  ({ className, label, type = 'REGISTER', callback }: SignUpBtnProps) => {
    const dispatch = useAppDispatch();

    const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

    const isMobile = useScreenSize();

    const openForm = (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      if (isMobile) {
        setDrawerChildren(type);
        setIsDrawerOpen(true);
      } else {
        dispatch(toggleModalOn(type));
      }

      if (callback) callback();
    };

    return (
      <button
        type="button"
        className={className || styles.signUpBtn}
        onClick={openForm}
      >
        {label}
      </button>
    );
  },
);
