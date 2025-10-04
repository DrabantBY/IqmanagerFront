import type { CategoriesType } from '@categories/types';

import { memo } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoryItemProps = {
  category: CategoriesType.Data;
  isActive: boolean;
};

export const CategoryItem = memo(
  ({ category, isActive }: CategoryItemProps) => {
    const className = isActive ? styles.categoryActive : styles.category;

    const href = category.itsEnd
      ? {
          pathname: '/posts',
          query: { idParent: category.idParent, id: category.id },
        }
      : `/categories/${category.id}`;

    return (
      <>
        <li className={className}>
          <Link href={href} scroll={false} onClick={(e) => e.stopPropagation()}>
            {category.categoryNames}
          </Link>
        </li>
        <hr />
      </>
    );
  },
);
