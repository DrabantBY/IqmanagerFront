import type { ReactNode } from 'react';

import type { CategoriesType } from '@categories/types';

import { memo } from 'react';

import { CategoryBtn } from './CategoryBtn';
import { CategoryItem } from './CategoryItem';
import { CategoryPopNow } from './CategoryPopNow';

import styles from './styles.module.scss';

type CategoryListProps = {
  children?: ReactNode;
  size?: number;
  title?: string;
  hasPopular?: boolean;
  activeId?: number | string;
  list: CategoriesType.Data[];
};

export const CategoryList = memo(
  ({
    children,
    list,
    activeId,
    hasPopular = false,
    title,
    size = list.length,
  }: CategoryListProps) => {
    return (
      <>
        {!title ? null : (
          <h3 className={styles.categoryTitle}> Категории раздела "{title}"</h3>
        )}
        <ul className={styles.categoryList}>
          <hr />

          {hasPopular ? (
            <CategoryPopNow
              href="/categories"
              label="Популярно сейчас"
              hasActiveId={!!activeId}
            />
          ) : null}

          {list.slice(0, size).map((item) => (
            <CategoryItem
              key={item.id}
              category={item}
              isActive={activeId === item.id}
            />
          ))}
          {children}
          <CategoryBtn categories={list.slice(size)} activeId={activeId} />
        </ul>
      </>
    );
  },
);
