import type { PostType } from '@common/types';

import Link from 'next/link';

import { memo } from 'react';

import { Picture } from '@common/ui';
import { formatCurrency } from '@common/utils';

import StarSvg from 'public/assets/svg/star.svg';
import ChatIcon from 'public/assets/svg/chat.svg';
import LikeSvg from 'public/assets/svg/like.svg';
import PercentSvg from 'public/assets/svg/persent.svg';

import styles from './styles.module.scss';

type SearchListProps = {
  posts: PostType.Card[];
  onClick: () => void;
};

export const SearchList = memo(({ posts, onClick }: SearchListProps) => {
  return (
    <ul className={styles.postList} onClick={onClick}>
      {posts.slice(0, 4).map((post) => (
        <li key={post.id}>
          <Link
            className={styles.postLink}
            href={{ pathname: `/post/${post.id}`, query: { categoryId: -1 } }}
          >
            <Picture
              classFigure={styles.postFigure}
              classImage={styles.postImage}
              src={post.image}
              sizes="90px"
            />

            <span className={styles.postBody}>
              <span className={styles.postAddress}>{post.address}</span>
              <span className={styles.postTitle}>{post.name}</span>
              <hr />
              <span className={styles.postRating}>
                <span>
                  <StarSvg /> {post.stars}
                </span>

                <span>
                  <ChatIcon /> {post.comments}
                </span>
              </span>

              <span className={styles.postLabels}>
                {post.like ? (
                  <span>
                    <LikeSvg />
                  </span>
                ) : null}
                {post.lowPrice ? (
                  <span>
                    <PercentSvg />
                  </span>
                ) : null}
                {formatCurrency(post.price, post.currency)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
});
