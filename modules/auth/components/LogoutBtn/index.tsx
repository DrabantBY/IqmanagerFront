import type { ROLE_TYPE_ENUM } from '@common/enums';

import { memo } from 'react';

import { useRouter } from 'next/navigation';

import { logoutUserThunk } from '@common/redux';

import { useAppDispatch } from 'store/store';

type LogoutBtnProps = {
  label: string;
  role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
  className?: string;
};

export const LogoutBtn = memo(({ label, className, role }: LogoutBtnProps) => {
  const dispatch = useAppDispatch();
  const { push } = useRouter();

  return (
    <button
      className={className}
      type="button"
      onClick={() => {
        push('/');
        dispatch(logoutUserThunk(role));
      }}
    >
      {label}
    </button>
  );
});
