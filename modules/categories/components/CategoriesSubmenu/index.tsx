import type { CategoriesType } from '@categories/types';

import { Fragment } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoriesSubmenuProps = {
  submenu: CategoriesType.Menu[];
  title: string;
  path: string;
  mobile?: boolean;
};

export const CategoriesSubmenu = ({
  submenu,
  title,
  path,
  mobile = false,
}: CategoriesSubmenuProps) => {
  return (
    <section className={styles.submenuSection}>
      <h2 className={styles.submenuTitle}>
        {mobile ? title.split(' / ').at(-1) : title}
      </h2>

      <ul className={styles.submenuList}>
        {submenu.map(({ id, categoryNames, itsEnd }, index) => {
          const href = itsEnd
            ? { pathname: '/posts', query: { id }, hash: '#breadcrumbs' }
            : `/categories${path}/${id}#breadcrumbs`;

          return (
            <Fragment key={id}>
              <li>
                <Link href={href}>{categoryNames}</Link>
              </li>
              {index !== submenu.length - 1 ? <hr /> : null}
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
};
