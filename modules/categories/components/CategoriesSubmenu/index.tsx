import type { CategoriesType } from '@categories/types';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoriesSubmenuProps = {
  submenu: CategoriesType.Menu[];
  title: string;
  path: string;
};

export const CategoriesSubmenu = ({
  submenu,
  title,
  path,
}: CategoriesSubmenuProps) => {
  return (
    <section className={styles.submenuSection}>
      <h2 className={styles.submenuTitle}>{title}</h2>

      <ul className={styles.submenuList}>
        {submenu.map(({ id, categoryNames, itsEnd }) => {
          const href = itsEnd
            ? { pathname: '/posts', query: { id } }
            : `/categories${path}/${id}`;

          return (
            <li key={id}>
              <Link href={href}>{categoryNames}</Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
