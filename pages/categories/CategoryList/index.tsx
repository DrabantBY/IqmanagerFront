import Link from 'next/link';
import { Fragment } from 'react';
import SvgArrowDown from 'public/assets/redesigned/categories/arrow-down.svg';

import type { Category } from 'store/Categories/categoriesSlice';

import styles from './styles.module.scss';

interface CategoryListPropsType {
  categories: Category[];
}

export const CategoryList = ({ categories }: CategoryListPropsType) => {
  return (
    <section className={styles.categoryListSection}>
      <h2 className={styles.categoryListTitle}>Все категории</h2>

      <ul className={styles.categoryListBody}>
        <li className={styles.categoryListItemActive}>
          <Link href={'/categories'}>
            Популярно сейчас <SvgArrowDown />
          </Link>
        </li>

        <hr />

        {categories.map(({ id, categoryNames }, index) => (
          <Fragment key={id}>
            <li className={styles.categoryListItem}>
              <Link href={`/categories/${id}`}>
                {categoryNames} <SvgArrowDown />
              </Link>
            </li>
            {index === categories.length - 1 ? null : <hr />}
          </Fragment>
        ))}
      </ul>
    </section>
  );
};
