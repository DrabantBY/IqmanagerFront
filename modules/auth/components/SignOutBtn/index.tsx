import type { ROLE_TYPE_ENUM } from '@common/enums';

import { memo } from 'react';

import { useRouter } from 'next/navigation';

import { logoutUserThunk } from '@common/redux';

import { useAppDispatch } from 'store/store';

type SignOutBtnProps = {
  label: string;
  role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
  className?: string;
  callback?: () => void;
};

export const SignOutBtn = memo(
  ({ label, className, callback, role }: SignOutBtnProps) => {
    const dispatch = useAppDispatch();
    const { push } = useRouter();

    return (
      <button
        className={className}
        type="button"
        onClick={() => {
          if (callback) callback();
          dispatch(logoutUserThunk(role));
          push('/');
        }}
      >
        {label}
      </button>
    );
  },
);
