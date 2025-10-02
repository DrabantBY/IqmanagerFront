import type { ReactNode } from 'react';
import type { CategoriesType } from '@categories/types';

import { Fragment, memo } from 'react';

import Link from 'next/link';

import ArrowDownSvg from 'public/assets/svg/arrow-down.svg';

import styles from './styles.module.scss';

type CategoryListProps = {
  children?: ReactNode;
  list: CategoriesType.Data[];
  activeId?: number | string;
};

export const CategoryList = memo(
  ({ children, list, activeId }: CategoryListProps) => {
    return (
      <ul className={styles.categoryList}>
        <li
          className={
            !activeId ? styles.categoryItemActive : styles.categoryItem
          }
        >
          {children ?? (
            <Link href="/categories" scroll={false}>
              Популярно сейчас <ArrowDownSvg />
            </Link>
          )}
        </li>
        <hr />

        {list.map(({ id, idParent, categoryNames, itsEnd }) => {
          const className =
            id === activeId ? styles.categoryItemActive : styles.categoryItem;
          const href = itsEnd
            ? { pathname: '/posts', query: { idParent, id } }
            : `/categories/${id}`;

          return (
            <Fragment key={id}>
              <li className={className}>
                <Link href={href} scroll={false}>
                  {categoryNames} <ArrowDownSvg />
                </Link>
              </li>
              <hr />
            </Fragment>
          );
        })}
      </ul>
    );
  },
);
