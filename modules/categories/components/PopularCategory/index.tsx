import type { CategoriesType } from '@categories/types';

import Image from 'next/image';
import Link from 'next/link';

import { CLIENT_SERVER_BASE } from 'consts/url';
import { IMAGE_BLUR_DATA } from '@common/const';
import { divideTextList, formatCurrency } from '@common/utils';

import LikeSvg from 'public/assets/svg/like.svg';
import PercentSvg from 'public/assets/svg/persent.svg';
import StarSvg from 'public/assets/svg/star.svg';
import ReviewSvg from 'public/assets/svg/review.svg';

import styles from './styles.module.scss';

type PopularCategoryProps = {
  post: CategoriesType.PopularPost;
};

export const PopularCategory = ({ post }: PopularCategoryProps) => {
  return (
    <li>
      <Link className={styles.postItemShell} href={`/post/${post.id}`}>
        <figure className={styles.postItemFigure}>
          <Image
            className={styles.postItemImage}
            src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${post.image}`}
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_DATA}
            alt="post picture"
            fill
            sizes="340px"
          />
        </figure>

        <h3 className={styles.postItemTitle}>
          {post.name}

          <span className={styles.postItemSubtitle}>{post.address}</span>
        </h3>

        <hr />

        <ul className={styles.postItemDesktopText}>
          {divideTextList(post.title).map((chunk, i) => (
            <li key={i}>{chunk}</li>
          ))}
        </ul>

        <div className={styles.postItemSide}>
          <span className={styles.postItemId}>{post.id}</span>

          <div className={styles.postItemLabel}>
            {post.like ? (
              <span>
                <LikeSvg /> IQ&nbsp;рекомендует
              </span>
            ) : null}

            {post.lowPrice ? (
              <span>
                <PercentSvg /> Выгодно
              </span>
            ) : null}
          </div>

          <div className={styles.postItemRating}>
            <span>
              <StarSvg /> {post.stars}
            </span>

            <span>
              <ReviewSvg /> {post.comments} отзывов
            </span>
          </div>

          <ul className={styles.postItemMobileText}>
            {divideTextList(post.title).map((chunk, i) => (
              <li key={i}>{chunk}</li>
            ))}
          </ul>

          <span className={styles.postItemPrice}>
            {formatCurrency(post.price, post.currency)}
          </span>

          <span className={styles.postItemLink}>Подробнее</span>
        </div>
      </Link>
    </li>
  );
};
