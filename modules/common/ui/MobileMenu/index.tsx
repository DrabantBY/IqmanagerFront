import type { CategoriesType } from '@categories/types';

import Link from 'next/link';

import { SideMenuShell, CategoryList } from '@common/ui';

import MenuSvg from 'public/assets/svg/menu.svg';

import styles from './styles.module.scss';

type MobileMenuPropsType = {
  handler: () => void;
  menu: CategoriesType.Data[];
};

export const MobileMenu = ({ handler, menu }: MobileMenuPropsType) => {
  return (
    <SideMenuShell
      title="Меню"
      openBtn={(onClick) => (
        <button className={styles.menuOpenBtn} type="button" onClick={onClick}>
          <MenuSvg width={25} height={25} />
        </button>
      )}
    >
      {(closeMenu) => (
        <>
          <nav onClick={closeMenu}>
            <CategoryList list={menu} hasPopular activeId="0">
              <li>
                <Link className={styles.menuItem} href="/about" scroll={false}>
                  О нас
                </Link>
              </li>
              <hr />
              <li>
                <Link
                  className={styles.menuItem}
                  href="/contacts"
                  scroll={false}
                >
                  Контакты
                </Link>
              </li>
              <hr />
            </CategoryList>
          </nav>

          <button
            className={styles.openRequestBtn}
            type="button"
            onClick={() => {
              handler();
              closeMenu();
            }}
          >
            решите за меня :)
          </button>
        </>
      )}
    </SideMenuShell>
  );
};
