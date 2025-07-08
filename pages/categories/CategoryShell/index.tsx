import { CategoryList } from '../CategoryList';
import { PopularCategoryList } from '../PopularCategoryList';

import type { Category } from 'store/Categories/categoriesSlice';
import type { CategoryFromApi } from 'store/api/landingApi';

import styles from './styles.module.scss';

interface CategoryShellPropsType {
  list: Category[];
  popular: CategoryFromApi[];
}

export const CategoryShell = ({ list, popular }: CategoryShellPropsType) => {
  return (
    <div className={`${styles.categoryShell} __container`}>
      <CategoryList categories={list} />
      <PopularCategoryList categories={popular} />
    </div>
  );
};
