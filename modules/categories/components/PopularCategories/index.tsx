import type { CategoriesType } from '@categories/types';

import { PopularCategory } from '@categories/components';

import styles from './styles.module.scss';

interface PopularCategoriesPropsType {
  categories: CategoriesType.PopularPost[];
}

export const PopularCategories = ({
  categories,
}: PopularCategoriesPropsType) => {
  return (
    <section className={styles.popularSection}>
      <h1 className={styles.popularTitle}>Популярно сейчас</h1>

      <ul className={styles.popularList}>
        {categories.map((category) => (
          <PopularCategory key={category.id} post={category} />
        ))}
      </ul>
    </section>
  );
};
