import { memo, useCallback, useRef } from 'react';

import Link from 'next/link';

import { ROLE_TYPE_ENUM } from '@common/enums';

import { ROLE_LINK_LIST } from '@layout/const';

import { SignInBtn, SignOutBtn, SignUpBtn } from '@auth/components';

import UserIcon from 'public/assets/svg/user.svg';

import styles from './styles.module.scss';

type UserPopoverProps = {
  name: string | null;
  role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[] | null;
};

export const UserPopover = memo(({ role, name }: UserPopoverProps) => {
  const popoverRef = useRef<HTMLUListElement | null>(null);

  const hidePopover = useCallback(() => {
    popoverRef.current?.hidePopover();
  }, []);

  return (
    <>
      <button
        popoverTarget="user-popover"
        className={styles.userPopoverBtn}
        type="button"
      >
        <UserIcon width={28} height={28} />
      </button>

      <ul
        ref={popoverRef}
        className={styles.userPopoverList}
        id="user-popover"
        popover="auto"
      >
        <li>{name ?? 'Гость'}</li>

        {role === null ? (
          <>
            <li>
              <SignInBtn
                label="Авторизация"
                className={styles.userPopoverBtn}
              />
            </li>
            <li>
              <SignUpBtn
                label="Регистрация"
                className={styles.userPopoverBtn}
                callback={hidePopover}
                type="REGISTER"
              />
            </li>
          </>
        ) : (
          <>
            {ROLE_LINK_LIST[
              Array.isArray(role) ? ROLE_TYPE_ENUM.ADMIN : role
            ].map(({ href, label }) => (
              <li>
                <Link href={href}>{label}</Link>
              </li>
            ))}

            <li>
              <SignOutBtn
                label="Выйти"
                role={role}
                className={styles.userPopoverBtn}
                callback={hidePopover}
              />
            </li>
          </>
        )}
      </ul>
    </>
  );
});
