import type { CategoriesType } from '@categories/types';

import { Fragment, memo } from 'react';

import Link from 'next/link';

import ArrowDownSvg from 'public/assets/svg/arrow-down.svg';

import styles from './styles.module.scss';

type CategoryListProps = {
  list: CategoriesType.Data[];
  activeId?: number | string;
  hasPopular?: boolean;
};

export const CategoryList = memo(
  ({ list, activeId, hasPopular = false }: CategoryListProps) => {
    return (
      <ul className={styles.categoryList}>
        {hasPopular ? (
          <>
            <hr />
            <li
              className={
                !activeId ? styles.categoryItemActive : styles.categoryItem
              }
            >
              <Link href="/categories" scroll={false}>
                Популярно сейчас <ArrowDownSvg />
              </Link>
            </li>
          </>
        ) : null}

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
