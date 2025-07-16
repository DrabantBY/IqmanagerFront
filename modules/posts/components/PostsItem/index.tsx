import type { PostsType } from '@posts/types';

import Image from 'next/image';
import Link from 'next/link';

import { formatCurrency } from '@common/utils';

import LikeSvg from 'public/assets/redesigned/categories/like.svg';
import PercentSvg from 'public/assets/redesigned/categories/persent.svg';
import StarSvg from 'public/assets/redesigned/categories/star.svg';

import placeholder from 'public/assets/redesigned/categories/placeholder-post.jpg';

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
          src={placeholder}
          alt="post picture"
          fill={true}
          sizes="340px"
        />
      </figure>

      <section>
        <h3 className={styles.postItemTitle}>{post.name}</h3>

        <h4 className={styles.postItemSubtitle}>{post.address}</h4>

        <p className={styles.postItemText}>{post.title}</p>
      </section>

      <div className={styles.postItemFooter}>
        <span className={styles.postItemId}>{post.id}</span>

        <div className={styles.postTooltip}>
          <span
            className={styles.postItemTooltip}
            data-tooltip="IQM рекомендует"
          >
            <LikeSvg />
          </span>
          <span className={styles.postItemTooltip} data-tooltip="Низкая цена">
            <PercentSvg />
          </span>
        </div>

        <span className={styles.postItemRating}>
          {Array.from({ length: 5 }, (_, i) => (
            <StarSvg
              key={i}
              fill={
                !post.stars && post.stars >= i + 1 ? 'currentColor' : 'none'
              }
            />
          ))}
        </span>

        <span className={styles.postItemPrice}>
          {formatCurrency(post.price, post.currency)}
        </span>

        <Link className={styles.postItemLink} href={`/post/${post.id}`}>
          пригласить
        </Link>
      </div>
    </li>
  );
};
