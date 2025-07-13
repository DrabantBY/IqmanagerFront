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
  activeId?: number;
}

export const CategoryShell = ({
  list,
  popular,
  sublist,
  activeId,
}: CategoryShellPropsType) => {
  return (
    <div className={`${styles.categoryShell} __container`}>
      <CategoryList categories={list} activeId={activeId} />
      {popular ? <PopularCategoryList categories={popular} /> : null}
      {sublist ? <SubcategoryList subcategories={sublist} /> : null}
    </div>
  );
};
