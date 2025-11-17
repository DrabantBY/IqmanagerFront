import { memo, useCallback, useRef } from 'react';

import Link from 'next/link';

import { ROLE_TYPE_ENUM } from '@common/enums';

import { ROLE_LINK_LIST } from '@layout/const';
import { DialogBtn } from '@layout/components';

import { LogoutBtn } from '@auth/components';

import UserIcon from 'public/assets/svg/user.svg';

import styles from './styles.module.scss';
import { DIALOG_TYPE_ENUM } from '@layout/enums';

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
        className={styles.userPopoverIcon}
        type="button"
      >
        <UserIcon width={28} height={28} />
      </button>

      <ul
        ref={popoverRef}
        className={styles.userPopoverList}
        id="user-popover"
        popover="auto"
        onClick={hidePopover}
      >
        <li>{name ?? 'Гость'}</li>

        {role === null ? (
          <>
            <li>
              <DialogBtn
                type={DIALOG_TYPE_ENUM.SIGN_IN}
                label="Авторизация"
                className={styles.userPopoverAction}
              />
            </li>
            <li>
              <DialogBtn
                label="Регистрация"
                className={styles.userPopoverAction}
                type={DIALOG_TYPE_ENUM.SIGN_UP}
              />
            </li>
          </>
        ) : (
          <>
            {ROLE_LINK_LIST[
              Array.isArray(role) ? ROLE_TYPE_ENUM.ADMIN : role
            ].map(({ href, label }) => (
              <li key={label}>
                <Link className={styles.userPopoverAction} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </>
        )}

        {Array.isArray(role) ? null : (
          <li>
            <DialogBtn
              label={role === null ? 'Забыл(а) пароль' : 'Смена пароля'}
              className={styles.userPopoverAction}
              type={DIALOG_TYPE_ENUM.RESET}
            />
          </li>
        )}

        {role === null ? null : (
          <li>
            <LogoutBtn
              label="Выйти"
              role={role}
              className={styles.userPopoverAction}
            />
          </li>
        )}
      </ul>
    </>
  );
});
