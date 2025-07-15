import type { CategoriesType } from '@categories/types';

import Link from 'next/link';

import { Breadcrumbs } from '@categories/components';

import { parseBreadcrumbs } from '@categories/utils';

import styles from './styles.module.scss';

type CategoriesSubmenuProps = {
  submenu: CategoriesType.Menu[];
  breadcrumbs: CategoriesType.BreadcrumbSrc[];
};

export const CategoriesSubmenu = ({
  submenu,
  breadcrumbs,
}: CategoriesSubmenuProps) => {
  const breadcrumbsData: CategoriesType.BreadcrumbsData =
    parseBreadcrumbs(breadcrumbs);

  return (
    <div>
      <Breadcrumbs links={breadcrumbsData.links} />

      <section className={styles.submenuSection}>
        <h2 className={styles.submenuTitle}>{breadcrumbsData.title}</h2>

        <ul className={styles.submenuList}>
          {submenu.map(({ id, categoryNames }) => {
            const href = `${breadcrumbsData.path}/${id}`;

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
