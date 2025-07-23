import type { CategoriesType } from '@categories/types';

import Link from 'next/link';

import { Fragment } from 'react';

import { SideMenuShell } from '@common/ui';

import ArrowDownSvg from '/public/assets/redesigned/categories/arrow-down.svg';
import LinkSvg from '/public/assets/redesigned/categories/link.svg';

import styles from './styles.module.scss';

type CategoriesMenuPropsType = {
  menu: CategoriesType.Menu[];
  activeId?: number | string;
  mobile?: boolean;
};

export const CategoriesMenu = ({
  menu,
  activeId,
  mobile = false,
}: CategoriesMenuPropsType) => {
  if (mobile) {
    return (
      <SideMenuShell
        title="Все категории"
        openBtn={(openMenu) => (
          <button
            className={styles.menuOpenBtn}
            type="button"
            onClick={openMenu}
          >
            <LinkSvg width={25} height={25} />
          </button>
        )}
      >
        <ul className={styles.menuBody}>
          <li className={!activeId ? styles.menuItemActive : styles.menuItem}>
            <Link href={`/categories`}>Популярно сейчас</Link>
          </li>

          <hr />

          {menu.map(({ id, categoryNames }, index) => {
            const className =
              id === activeId ? styles.menuItemActive : styles.menuItem;

            return (
              <Fragment key={id}>
                <li className={className}>
                  <Link href={`/categories/${id}`}>{categoryNames}</Link>
                </li>
                {index === menu.length - 1 ? null : <hr />}
              </Fragment>
            );
          })}
        </ul>
      </SideMenuShell>
    );
  }

  return (
    <section className={styles.menuSection}>
      <h2 className={styles.menuTitle}>Все категории</h2>

      <ul className={styles.menuBody}>
        <li className={!activeId ? styles.menuItemActive : styles.menuItem}>
          <Link href={`/categories`}>
            Популярно сейчас <ArrowDownSvg />
          </Link>
        </li>

        <hr />

        {menu.map(({ id, categoryNames }, index) => {
          const className =
            id === activeId ? styles.menuItemActive : styles.menuItem;

          return (
            <Fragment key={id}>
              <li className={className}>
                <Link href={`/categories/${id}`}>
                  {categoryNames} <ArrowDownSvg />
                </Link>
              </li>
              {index === menu.length - 1 ? null : <hr />}
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
};
