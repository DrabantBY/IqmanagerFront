import type { CommonType } from '@common/types';

import Link from 'next/link';

import { OrderBtn, Picture } from '@common/ui';
import { divideTextList, formatCurrency, formatSuffix } from '@common/utils';

import LikeSvg from 'public/assets/svg/like.svg';
import PercentSvg from 'public/assets/svg/persent.svg';
import StarSvg from 'public/assets/svg/star.svg';
import ReviewSvg from 'public/assets/svg/review.svg';

import styles from './styles.module.scss';

type PostCardProps = {
  post: CommonType.Post;
};

export const PostCard = ({ post }: PostCardProps) => {
  return (
    <li>
      <Link className={styles.postCardShell} href={`/post/${post.id}`}>
        <Picture
          classFigure={styles.postCardFigure}
          classImage={styles.postCardImage}
          src={post.image}
        />

        <h3 className={styles.postCardTitle}>
          {post.name}

          <span className={styles.postCardSubtitle}>{post.address}</span>
        </h3>

        <hr />

        <ul className={styles.postCardDesktopText}>
          {divideTextList(post.title).map((chunk, i) => (
            <li key={i}>{chunk}</li>
          ))}
        </ul>

        <div className={styles.postCardSide}>
          <span className={styles.postCardId}>{post.id}</span>

          <span className={styles.postCardLabel}>
            {post.like ? (
              <span>
                <LikeSvg /> IQ рекомендует
              </span>
            ) : null}

            {post.lowPrice ? (
              <span>
                <PercentSvg /> Выгодно
              </span>
            ) : null}
          </span>

          <div className={styles.postCardRating}>
            <span>
              <StarSvg /> {post.stars}
            </span>

            <span>
              <ReviewSvg /> {formatSuffix(post.comments, 'отзыв')}
            </span>
          </div>

          <ul className={styles.postCardMobileText}>
            {divideTextList(post.title).map((chunk, i) => (
              <li key={i}>{chunk}</li>
            ))}
          </ul>

          <span className={styles.postCardPrice}>
            {formatCurrency(post.price, post.currency)}
          </span>

          <OrderBtn
            className={styles.postCardLink}
            label="заказать"
            postId={post.id}
          />
        </div>
      </Link>
    </li>
  );
};
