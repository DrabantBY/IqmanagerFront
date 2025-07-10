import Link from 'next/link';
import type { CategoriesState } from 'store/Categories/categoriesByIdSlice';

import styles from './styles.module.scss';

interface SubcategoryListProps {
  subcategories: CategoriesState;
}

export const SubcategoryList = ({ subcategories }: SubcategoryListProps) => {
  return (
    <section className={styles.subcategorySection}>
      <h2 className={styles.subcategoryTitle}>{subcategories.categoryName}</h2>

      {subcategories.categoriesList ? (
        <ul className={styles.subcategoryList}>
          {subcategories.categoriesList.map(({ id, categoryNames }) => (
            <li key={id}>
              <Link href={`/${id}`}>{categoryNames}</Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
};
