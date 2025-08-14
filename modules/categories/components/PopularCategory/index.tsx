import type { CategoriesType } from '@categories/types';

import Link from 'next/link';
import Image from 'next/image';

import { CLIENT_SERVER_BASE } from 'consts/url';

import { IMAGE_BLUR_DATA } from '@common/const';
import { formatCurrency, divideTextList } from '@common/utils';

import PercentSvg from 'public/assets/redesigned/categories/persent.svg';
import LikeSvg from 'public/assets/redesigned/categories/like.svg';
import StarSvg from 'public/assets/redesigned/categories/star.svg';

import styles from './styles.module.scss';

type PopularCategoryPropsType = {
  category: CategoriesType.PopularPost;
};

export const PopularCategory = ({ category }: PopularCategoryPropsType) => {
  return (
    <li className={styles.popularItemShell}>
      <figure className={styles.popularItemFigure}>
        <Image
          className={styles.popularItemImage}
          src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${category.image}`}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA}
          alt="popular category picture"
          fill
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
          {category.like ? (
            <span
              className={styles.popularItemTooltip}
              data-tooltip="IQM рекомендует"
            >
              <LikeSvg />
            </span>
          ) : null}

          {category.lowPrice ? (
            <span
              className={styles.popularItemTooltip}
              data-tooltip="Низкая цена"
            >
              <PercentSvg />
            </span>
          ) : null}

          <span className={styles.popularItemRating}>
            {Array.from({ length: 5 }, (_, i) => (
              <StarSvg
                key={i}
                fill={
                  category.stars && category.stars >= i + 1
                    ? 'currentColor'
                    : 'none'
                }
              />
            ))}
          </span>
        </div>

        <ul className={styles.popularItemText}>
          {divideTextList(category.title).map((chunk, i) => (
            <li key={i}>{chunk}</li>
          ))}
        </ul>

        <Link className={styles.popularItemLink} href={`/post/${category.id}`}>
          подробнее
        </Link>
      </div>
    </li>
  );
};
