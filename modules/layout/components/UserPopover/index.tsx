import { memo } from 'react';

import { ROLE_TYPE_ENUM } from '@common/enums';

import { SignOutBtn, SignUpBtn } from '@auth/components';

import UserIcon from 'public/assets/svg/user.svg';

import styles from './styles.module.scss';

type UserPopoverProps = {
  name: string | null;
  role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[] | null;
};

export const UserPopover = memo(({ role, name }: UserPopoverProps) => {
  return (
    <>
      <button
        popoverTarget="user-popover"
        className={styles.userPopoverBtn}
        type="button"
      >
        <UserIcon width={28} height={28} />
      </button>

      <ul className={styles.userPopoverList} id="user-popover" popover="auto">
        <li>{name ?? 'Гость'}</li>

        {role === null ? (
          <>
            <li>
              <button
                className={styles.userPopoverBtn}
                popoverTarget="user-popover"
                popoverTargetAction="hide"
                type="button"
              >
                Вход
              </button>
            </li>
            <li>
              <SignUpBtn
                label="Регистрация"
                className={styles.userPopoverBtn}
                popoverTarget="user-popover"
                popoverTargetAction="hide"
              />
            </li>
          </>
        ) : (
          <li>
            <SignOutBtn
              className={styles.userPopoverBtn}
              popoverTarget="user-popover"
              popoverTargetAction="hide"
              label="Выйти"
            />
          </li>
        )}
      </ul>
    </>
  );
});
