import type { ReactNode } from 'react';

import Link from 'next/link';

import { SideMenuShell } from '@common/ui';

import MenuSvg from 'public/assets/redesigned/categories/menu.svg';

import styles from './styles.module.scss';

type MobileMenuPropsType = {
  handler: () => void;
};

export const MobileMenu = ({ handler }: MobileMenuPropsType) => {
  return (
    <SideMenuShell
      title="Меню"
      openBtn={(onClick) => (
        <button className={styles.menuOpenBtn} type="button" onClick={onClick}>
          <MenuSvg width={25} height={25} />
        </button>
      )}
      closeBtn={(onClick: () => void): ReactNode => (
        <button
          className={styles.openRequestBtn}
          type="button"
          onClick={() => {
            onClick();
            handler();
          }}
        >
          решите за меня :)
        </button>
      )}
    >
      <nav>
        <ul className={styles.menuList}>
          <li>
            <Link href="/categories">Каталог</Link>
          </li>

          <hr />
          <li>
            <Link href="/project-history">О нас</Link>
          </li>

          <hr />
          <li>
            <Link href="/contacts">Контакты</Link>
          </li>
        </ul>
      </nav>
    </SideMenuShell>
  );
};
