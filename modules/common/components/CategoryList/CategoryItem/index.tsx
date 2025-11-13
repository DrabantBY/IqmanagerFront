import type { CategoriesType } from '@categories/types';

import { memo } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoryItemProps = {
  category: CategoriesType.Data;
  isActive: boolean;
  path?: string;
};

export const CategoryItem = memo(
  ({ category, isActive, path = '' }: CategoryItemProps) => {
    const className = isActive ? styles.categoryActive : styles.category;

    const href = category.itsEnd
      ? {
          pathname: '/posts',
          query: { idParent: category.idParent, id: category.id, page: 1 },
        }
      : `/categories${path?.replace(/\/\d+$|^$/, `/${category.id}`)}`;

    return (
      <>
        <li className={className}>
          <Link href={href} scroll={false}>
            {category.categoryNames}
          </Link>
        </li>
        <hr />
      </>
    );
  },
);
