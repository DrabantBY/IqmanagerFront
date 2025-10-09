import type { CategoriesType } from '@categories/types';

import { memo } from 'react';

import { useOutsideClick } from '@common/hooks';
import { CategoryItem } from '../CategoryItem';

import ArrowDownIcon from 'public/assets/svg/arrow-down.svg';
import ArrowUpIcon from 'public/assets/svg/arrow-up.svg';

import styles from './styles.module.scss';

type CategoryBtnProps = {
  categories: CategoriesType.Data[];
  activeId?: number | string;
  path?: string;
};

export const CategoryBtn = memo(
  ({ categories, activeId, path }: CategoryBtnProps) => {
    const { state, show } = useOutsideClick<HTMLButtonElement>();

    if (categories.length === 0) return null;

    return state ? (
      <>
        {categories.map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
            isActive={category.id === activeId}
            path={path}
          />
        ))}
        <button className={styles.categoryBtn} type="button">
          Скрыть <ArrowUpIcon />
        </button>
        <hr />
      </>
    ) : (
      <>
        <button className={styles.categoryBtn} type="button" onClick={show}>
          Еще <ArrowDownIcon />
        </button>
        <hr />
      </>
    );
  },
);
