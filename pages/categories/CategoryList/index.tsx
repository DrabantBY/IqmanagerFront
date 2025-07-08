import Link from 'next/link';
import SvgArrow from '../../../public/assets/redesigned/categories/arrow.svg';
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
        {categories.map(({ id, categoryNames }, index) => (
          <>
            <li key={id}>
              <Link href={'/'}>
                {categoryNames} <SvgArrow />
              </Link>
            </li>
            {index === categories.length - 1 ? null : <hr />}
          </>
        ))}
      </ul>
    </section>
  );
};
