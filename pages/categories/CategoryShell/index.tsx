import { CategoryList } from '../CategoryList';
import type { Category } from 'store/Categories/categoriesSlice';

interface CategoryShellPropsType {
  list: Category[];
}

export const CategoryShell = ({ list }: CategoryShellPropsType) => {
  return (
    <div className="__container">
      <CategoryList categories={list} />
    </div>
  );
};
