import type { PostsType } from '@posts/types';

import Image from 'next/image';
import Link from 'next/link';

import { CLIENT_SERVER_BASE } from 'consts/url';
import { IMAGE_BLUR_DATA } from '@common/const';
import { formatCurrency } from '@common/utils';

import LikeSvg from 'public/assets/redesigned/categories/like.svg';
import PercentSvg from 'public/assets/redesigned/categories/persent.svg';
import StarSvg from 'public/assets/redesigned/categories/star.svg';

import styles from './styles.module.scss';

type PostsItemPropsType = {
  post: PostsType.Item;
};

export const PostsItem = ({ post }: PostsItemPropsType) => {
  return (
    <li className={styles.postItemShell}>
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

      <h3 className={styles.postItemTitle}>{post.name}</h3>

      <p className={styles.postItemSubtitle}>{post.address}</p>

      <span className={styles.postItemId}>{post.id}</span>

      <span className={styles.postItemPrice}>
        {formatCurrency(post.price, post.currency)}
      </span>

      <div className={styles.postItemRating}>
        <div className={styles.postItemStars}>
          {Array.from({ length: 5 }, (_, i) => (
            <StarSvg
              key={i}
              fill={
                !post.stars && post.stars >= i + 1 ? 'currentColor' : 'none'
              }
            />
          ))}
        </div>

        <span className={styles.postItemTooltips}>
          <span
            className={styles.postItemTooltip}
            data-tooltip="IQM рекомендует"
          >
            <LikeSvg />
          </span>
          <span className={styles.postItemTooltip} data-tooltip="Низкая цена">
            <PercentSvg />
          </span>
        </span>
      </div>

      <p className={styles.postItemText}>{post.title}</p>

      <Link className={styles.postItemLink} href={`/post/${post.id}`}>
        подробнее
      </Link>
    </li>
  );
};
