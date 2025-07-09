import { PopularCategoryItem } from '../PopularCategoryItem';
import type { CategoryFromApi } from 'store/api/landingApi';
import styles from './styles.module.scss';

interface PopularCategoryProps {
  categories: CategoryFromApi[];
}

export const PopularCategoryList = ({ categories }: PopularCategoryProps) => {
  return (
    <section className={styles.popularCategorySection}>
      <h2 className={styles.popularCategoryTitle}>Популярно сейчас</h2>

      <ul className={styles.popularCategoryList}>
        {categories.map((category) => (
          <PopularCategoryItem key={category.id} category={category} />
        ))}
      </ul>
    </section>
  );
};
