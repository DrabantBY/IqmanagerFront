import { ROLE_TYPE_ENUM } from '@common/enums';
import { selectUserState } from '@common/redux';

import {
  CartLink,
  FavoritesLink,
  SearchBtn,
  UserPopover,
} from '@layout/components';

import { useAppSelector } from 'store/store';

import styles from './styles.module.scss';

export const NavAction = () => {
  const { name, role, favorites, logged } = useAppSelector(selectUserState);

  return (
    <ul className={styles.navActionList}>
      <li>
        <SearchBtn />
      </li>
      {role === ROLE_TYPE_ENUM.CUSTOMER ? (
        <li>
          <FavoritesLink size={favorites?.length} />
        </li>
      ) : null}
      {role === ROLE_TYPE_ENUM.CUSTOMER || role === null ? (
        <li>
          <CartLink />
        </li>
      ) : null}
      <li>
        <UserPopover role={role} name={name} />
      </li>
    </ul>
  );
};
