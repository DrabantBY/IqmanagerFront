import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Link from 'next/link';

import { Breadcrumbs } from '@common/ui';

import styles from './styles.module.scss';

type CategoriesSubmenuProps = {
  submenu: CategoriesType.Menu[];
  breadcrumbs: BreadcrumbsType.Data;
};

export const CategoriesSubmenu = ({
  submenu,
  breadcrumbs,
}: CategoriesSubmenuProps) => {
  return (
    <div>
      <Breadcrumbs links={breadcrumbs.links} />

      <section className={styles.submenuSection}>
        <h2 className={styles.submenuTitle}>{breadcrumbs.title}</h2>

        <ul className={styles.submenuList}>
          {submenu.map(({ id, categoryNames, itsEnd }) => {
            const href = itsEnd
              ? { pathname: '/posts', query: { id } }
              : `/categories${breadcrumbs.path}/${id}`;

            return (
              <li key={id}>
                <Link href={href}>{categoryNames}</Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
