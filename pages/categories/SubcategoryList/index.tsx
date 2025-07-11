import Link from 'next/link';
import { Breadcrumbs } from '../Breadcrumbs';

import type { CategoriesState } from 'store/Categories/categoriesByIdSlice';

import styles from './styles.module.scss';

interface SubcategoryListProps {
  subcategories: CategoriesState;
}

export const SubcategoryList = ({ subcategories }: SubcategoryListProps) => {
  return (
    <div>
      {subcategories.breadcrumbData ? (
        <Breadcrumbs
          links={subcategories.breadcrumbData.toReversed().slice(2)}
        />
      ) : null}

      <section className={styles.subcategorySection}>
        <h2 className={styles.subcategoryTitle}>
          {subcategories.categoryName}
        </h2>

        {subcategories.categoriesList ? (
          <ul className={styles.subcategoryList}>
            {subcategories.categoriesList.map(({ id, categoryNames }) => (
              <li key={id}>
                <Link href={`/categories/${id}`}>{categoryNames}</Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  );
};
