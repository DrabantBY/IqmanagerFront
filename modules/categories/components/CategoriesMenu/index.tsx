import type { CategoriesType } from '@categories/types';

import { Fragment } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoriesMenuProps = {
  menu: CategoriesType.Data[];
  path: string;
};

export const CategoriesMenu = ({ menu, path }: CategoriesMenuProps) => {
  return (
    <ul className={styles.menuList}>
      {menu.map(({ id, idParent, categoryNames, itsEnd }, index) => {
        const href = itsEnd
          ? { pathname: '/posts', query: { id, idParent, page: 1 } }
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
  );
};
