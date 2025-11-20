import type { ReactNode } from 'react';
import type { PostType } from '@common/types';

import Link from 'next/link';

import { Picture } from '@common/ui';
import { divideTextList, formatCurrency, formatSuffix } from '@common/utils';

import LikeSvg from 'public/assets/svg/like.svg';
import PercentSvg from 'public/assets/svg/persent.svg';
import StarSvg from 'public/assets/svg/star.svg';
import ChatIcon from 'public/assets/svg/chat.svg';

import styles from './styles.module.scss';

type PostCardProps = {
  children: ReactNode;
  post: PostType.Card;
  categoryId?: string | number;
};

export const PostCard = ({
  children,
  post,
  categoryId = 1665,
}: PostCardProps) => {
  return (
    <li>
      <Link
        className={styles.postCardShell}
        href={{ pathname: `/post/${post.id}`, query: { categoryId } }}
      >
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
              <ChatIcon /> {formatSuffix(post.comments, 'отзыв')}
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

          <div className={styles.postCardControls}>{children}</div>
        </div>
      </Link>
    </li>
  );
};
