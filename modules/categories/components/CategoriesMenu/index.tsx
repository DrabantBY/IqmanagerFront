import type { CategoriesType } from '@categories/types';

import { Fragment } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoriesMenuProps = {
  menu: CategoriesType.Data[];
  title: string;
  path: string;
  mobile?: boolean;
};

export const CategoriesMenu = ({
  menu,
  title,
  path,
  mobile = false,
}: CategoriesMenuProps) => {
  return (
    <section className={styles.menuSection}>
      <h1 className={styles.menuTitle}>
        {mobile ? title.split(' / ').at(-1) : title}
      </h1>

      <ul className={styles.menuList}>
        {menu.map(({ id, idParent, categoryNames, itsEnd }, index) => {
          const href = itsEnd
            ? { pathname: '/posts', query: { id, idParent } }
            : `/categories${path}/${id}`;

          return (
            <Fragment key={id}>
              <li>
                <Link href={href} scroll={false}>
                  {categoryNames}
                </Link>
              </li>
              {index !== menu.length - 1 ? <hr /> : null}
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
};
