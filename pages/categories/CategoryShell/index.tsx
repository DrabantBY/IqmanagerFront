import { CategoryList } from '../CategoryList';
import { PopularCategoryList } from '../PopularCategoryList';
import { SubcategoryList } from '../SubcategoryList';

import type { Category } from 'store/Categories/categoriesSlice';
import type { CategoryFromApi } from 'store/api/landingApi';

import styles from './styles.module.scss';

interface CategoryShellPropsType {
  list: Category[];
  popular?: CategoryFromApi[];
  sublist?: Category[];
}

export const CategoryShell = ({
  list,
  popular,
  sublist,
}: CategoryShellPropsType) => {
  return (
    <div className={`${styles.categoryShell} __container`}>
      <CategoryList categories={list} />
      {popular ? <PopularCategoryList categories={popular} /> : null}
      {sublist ? <SubcategoryList subcategories={sublist} /> : null}
    </div>
  );
};
