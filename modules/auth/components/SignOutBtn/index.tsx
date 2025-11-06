import { memo } from 'react';

import { useRouter } from 'next/navigation';

import { logoutUserThunk } from '@common/redux';

import { useAppDispatch } from 'store/store';

type SignOutBtnProps = {
  label: string;
  className?: string;
  popoverTarget?: string;
  popoverTargetAction?: 'hide' | 'toggle' | 'show';
};

export const SignOutBtn = memo(({ label, ...other }: SignOutBtnProps) => {
  const dispatch = useAppDispatch();
  const { push } = useRouter();

  return (
    <button
      {...other}
      type="button"
      onClick={() => {
        dispatch(logoutUserThunk());
        push('/');
      }}
    >
      {label}
    </button>
  );
});
