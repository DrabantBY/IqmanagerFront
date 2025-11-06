import { memo } from 'react';

import { useRouter } from 'next/navigation';

import { logoutUserThunk } from '@common/redux';

import { useAppDispatch } from 'store/store';

type SignOutBtnProps = {
  label: string;
  className?: string;
  callback?: () => void;
};

export const SignOutBtn = memo(
  ({ label, className, callback }: SignOutBtnProps) => {
    const dispatch = useAppDispatch();
    const { push } = useRouter();

    return (
      <button
        className={className}
        type="button"
        onClick={() => {
          if (callback) callback();
          dispatch(logoutUserThunk());
          push('/');
        }}
      >
        {label}
      </button>
    );
  },
);
