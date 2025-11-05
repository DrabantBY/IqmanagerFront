import UserIcon from 'public/assets/svg/user.svg';

import styles from './styles.module.scss';

export const UserPopover = () => {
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
        <li>
          <button
            popoverTarget="user-popover"
            popoverTargetAction="hide"
            type="button"
          >
            Вход
          </button>
        </li>
        <li>
          <button
            popoverTarget="user-popover"
            popoverTargetAction="hide"
            type="button"
          >
            Регистрация
          </button>
        </li>
      </ul>
    </>
  );
};
