import { memo } from 'react';

import { useResizeObserver } from '@common/hooks';

import { useAppDispatch } from 'store/store';
import { toggleModalOn } from 'store/Modal/modalSlice';
import { useAvatarDrawerActions } from 'components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

type ApplicationBtnProps = {
  type: 'REGISTER' | 'REQUEST';
  className: string;
  label: string;
  callback?: () => void;
};

export const ApplicationBtn = memo(
  ({ type, className, label, callback }: ApplicationBtnProps) => {
    const dispatch = useAppDispatch();
    const mobile = useResizeObserver();
    const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

    const openForm = () => {
      if (mobile) {
        setDrawerChildren(type);
        setIsDrawerOpen(true);
      } else {
        dispatch(toggleModalOn(type));
      }

      if (callback) {
        callback();
      }
    };

    return (
      <button type="button" className={className} onClick={openForm}>
        {label}
      </button>
    );
  },
);
