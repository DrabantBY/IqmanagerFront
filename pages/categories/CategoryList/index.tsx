import Link from 'next/link';
import { Fragment } from 'react';
import SvgArrowDown from 'public/assets/redesigned/categories/arrow-down.svg';

import type { Category } from 'store/Categories/categoriesSlice';

import styles from './styles.module.scss';

interface CategoryListPropsType {
  categories: Category[];
  activeId?: number;
}

export const CategoryList = ({
  categories,
  activeId,
}: CategoryListPropsType) => {
  return (
    <section className={styles.categoryListSection}>
      <h2 className={styles.categoryListTitle}>Все категории</h2>

      <ul className={styles.categoryListBody}>
        <li
          className={
            !activeId ? styles.categoryListItemActive : styles.categoryListItem
          }
        >
          <Link href={'/categories'}>
            Популярно сейчас <SvgArrowDown />
          </Link>
        </li>

        <hr />

        {categories.map(({ id, idParent, categoryNames, itsEnd }, index) => {
          const href = itsEnd
            ? `/categories/${idParent}/${id}`
            : `/categories/${id}`;

          const className =
            id === activeId
              ? styles.categoryListItemActive
              : styles.categoryListItem;

          return (
            <Fragment key={id}>
              <li className={className}>
                <Link href={href}>
                  {categoryNames} <SvgArrowDown />
                </Link>
              </li>
              {index === categories.length - 1 ? null : <hr />}
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
};
