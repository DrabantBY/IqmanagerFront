import type { CategoriesType } from '@categories/types';

import Link from 'next/link';
import Image from 'next/image';

import PercentSvg from 'public/assets/redesigned/categories/persent.svg';
import LikeSvg from 'public/assets/redesigned/categories/like.svg';
import StarSvg from 'public/assets/redesigned/categories/star.svg';

import placeholder from 'public/assets/redesigned/categories/placeholder-popular.jpg';

import { formatCurrency } from '@common/utils';

import styles from './styles.module.scss';

type PopularCategoryPropsType = {
  category: CategoriesType.Popular;
};

export const PopularCategory = ({ category }: PopularCategoryPropsType) => {
  return (
    <li className={styles.popularItemShell}>
      <figure className={styles.popularItemFigure}>
        <Image
          className={styles.popularItemImage}
          src={placeholder}
          alt="popular category picture"
          fill={true}
          sizes="200px"
        />
      </figure>

      <div className={styles.popularItemInfo}>
        <h3 className={styles.popularItemTitle}>
          {category.name}
          <span className={styles.popularItemId}>{category.id}</span>
        </h3>

        <div className={styles.popularItemBody}>
          <span className={styles.popularItemPrice}>
            {formatCurrency(category.price, category.currency)}
          </span>

          <span
            className={styles.popularItemTooltip}
            data-tooltip="IQM рекомендует"
          >
            <LikeSvg />
          </span>
          <span
            className={styles.popularItemTooltip}
            data-tooltip="Низкая цена"
          >
            <PercentSvg />
          </span>

          <span className={styles.popularItemRating}>
            {Array.from({ length: 5 }, (_, i) => (
              <StarSvg
                key={i}
                fill={
                  !category.stars && category.stars >= i + 1
                    ? 'currentColor'
                    : 'none'
                }
              />
            ))}
          </span>
        </div>

        <p className={styles.popularItemText}>{category.title}</p>

        <Link className={styles.popularItemLink} href={`/post/${category.id}`}>
          подробнее
        </Link>
      </div>
    </li>
  );
};
