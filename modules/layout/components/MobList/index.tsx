import Link from 'next/link';

import { selectMenu } from '@common/redux';
import { SideMenuShell } from '@common/ui';
import { CategoryList } from '@common/components';

import MenuSvg from 'public/assets/svg/menu.svg';

import styles from './styles.module.scss';
import { useAppSelector } from 'store/store';

export const MobList = () => {
  const menu = useAppSelector(selectMenu);

  return (
    <SideMenuShell
      title="Меню"
      openBtn={(onClick) => (
        <button className={styles.mobBtn} type="button" onClick={onClick}>
          <MenuSvg width={25} height={25} />
        </button>
      )}
    >
      {(closeMenu) => (
        <>
          <nav onClick={closeMenu}>
            <CategoryList list={menu} hasPopular activeId="0">
              <li>
                <Link className={styles.mobLink} href="/about" scroll={false}>
                  О нас
                </Link>
              </li>
              <hr />
              <li>
                <Link
                  className={styles.mobLink}
                  href="/contacts"
                  scroll={false}
                >
                  Контакты
                </Link>
              </li>
              <hr />
              <Link href="/application" className={styles.mobApplication}>
                решите за меня :)
              </Link>
            </CategoryList>
          </nav>
        </>
      )}
    </SideMenuShell>
  );
};
