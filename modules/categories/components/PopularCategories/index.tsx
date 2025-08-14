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
      <h2 className={styles.popularTitle}>Популярно сейчас</h2>

      <ul className={styles.popularList}>
        {categories.map((category) => (
          <PopularCategory key={category.id} category={category} />
        ))}
      </ul>
    </section>
  );
};
