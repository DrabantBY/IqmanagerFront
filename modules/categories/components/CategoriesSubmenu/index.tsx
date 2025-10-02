import type { CategoriesType } from '@categories/types';

import { Fragment } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoriesSubmenuProps = {
  submenu: CategoriesType.Data[];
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
      <h1 className={styles.submenuTitle}>
        {mobile ? title.split(' / ').at(-1) : title}
      </h1>

      <ul className={styles.submenuList}>
        {submenu.map(({ id, idParent, categoryNames, itsEnd }, index) => {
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
              {index !== submenu.length - 1 ? <hr /> : null}
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
};
