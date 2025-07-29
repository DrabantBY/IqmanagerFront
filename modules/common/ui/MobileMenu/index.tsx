import type { CategoriesType } from '@categories/types';

import { Fragment } from 'react';

import Link from 'next/link';

import { SideMenuShell } from '@common/ui';

import MenuSvg from 'public/assets/redesigned/categories/menu.svg';

import styles from './styles.module.scss';

type MobileMenuPropsType = {
  handler: () => void;
  menu: CategoriesType.Menu[];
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
          <nav>
            <ul className={styles.menuList}>
              <li onClick={closeMenu}>
                <Link href="/categories">Популярно сейчас</Link>
              </li>
              <hr />
              {menu.map(({ id, categoryNames }) => (
                <Fragment key={id}>
                  <li onClick={closeMenu}>
                    <Link href={`/categories/${id}#breadcrumbs`}>
                      {categoryNames}
                    </Link>
                  </li>
                  <hr />
                </Fragment>
              ))}

              <li onClick={closeMenu}>
                <Link href="/project-history">О нас</Link>
              </li>

              <hr />
              <li onClick={closeMenu}>
                <Link href="/contacts">Контакты</Link>
              </li>
            </ul>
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
