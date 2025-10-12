import type { CommonType } from '@common/types';

import dynamic from 'next/dynamic';

import { PostCard } from '@common/components';

import styles from './styles.module.scss';

const CartBtnNoSSR = dynamic(
  () => import('@common/components/CartBtn').then(({ CartBtn }) => CartBtn),
  {
    ssr: false,
  },
);

type PostsListProps = {
  posts: CommonType.Post[];
};

export const PostsList = ({ posts }: PostsListProps) => {
  return (
    <ul className={styles.postsList}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post}>
          <CartBtnNoSSR postId={post.id} />
        </PostCard>
      ))}
    </ul>
  );
};
