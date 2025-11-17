import dynamic from 'next/dynamic';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { selectUserState } from '@common/redux';

import { CartLink, FavoritesLink, UserPopover } from '@layout/components';
import { SearchBtn } from '@search/components';

import { useAppSelector } from 'store/store';

import styles from './styles.module.scss';

const NoSsrCartLink = dynamic(
  () => import('@layout/components/CartLink').then(({ CartLink }) => CartLink),
  { ssr: false },
);

export const NavAction = () => {
  const { name, role, favorites, logged } = useAppSelector(selectUserState);

  return (
    <ul className={styles.navActionList}>
      <li>
        <SearchBtn />
      </li>
      {/*{role === ROLE_TYPE_ENUM.CUSTOMER ? (*/}
      {/*  <li>*/}
      {/*    <FavoritesLink size={favorites?.length} />*/}
      {/*  </li>*/}
      {/*) : null}*/}
      {role === ROLE_TYPE_ENUM.CUSTOMER || role === null ? (
        <li>
          <NoSsrCartLink />
        </li>
      ) : null}
      <li>
        <UserPopover role={role} name={name} />
      </li>
    </ul>
  );
};
