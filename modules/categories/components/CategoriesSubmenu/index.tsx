import type { CategoriesType } from '@categories/types';

import Link from 'next/link';

import { sortWords } from '@common/utils';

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
        {submenu
          .toSorted((a, b) => sortWords(a.categoryNames, b.categoryNames))
          .map(({ id, categoryNames, itsEnd }) => {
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
