import type { MouseEvent } from 'react';

import { memo } from 'react';

import { useScreenSize } from '@common/hooks';
import { useAppDispatch } from 'store/store';
import { toggleModalOn } from 'store/Modal/modalSlice';

import { useAvatarDrawerActions } from '../../../../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

import styles from './styles.module.scss';

type RegisterBtnProps = {
  className?: string;
  label: string;
};

export const RegisterBtn = memo(({ className, label }: RegisterBtnProps) => {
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
      className={className || styles.registerBtn}
      onClick={openForm}
    >
      {label}
    </button>
  );
});
