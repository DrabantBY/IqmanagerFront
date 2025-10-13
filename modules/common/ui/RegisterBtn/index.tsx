import type { MouseEvent } from 'react';

import { memo } from 'react';

import { useResizeObserver } from '@common/hooks';
import { useAppDispatch } from 'store/store';
import { toggleModalOn } from 'store/Modal/modalSlice';

import { useAvatarDrawerActions } from '../../../../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

type RegisterBtnProps = {
  className: string;
  label: string;
};

export const RegisterBtn = memo(({ className, label }: RegisterBtnProps) => {
  const dispatch = useAppDispatch();

  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const isMobile = useResizeObserver();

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
    <button type="button" className={className} onClick={openForm}>
      {label}
    </button>
  );
});
