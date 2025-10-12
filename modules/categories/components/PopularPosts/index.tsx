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

interface PopularPostsProps {
  posts: CommonType.Post[];
}

export const PopularPosts = ({ posts }: PopularPostsProps) => {
  return (
    <section className={styles.popularPostsShell}>
      <h1 className={styles.popularPostsTitle}>Популярно сейчас</h1>

      <ul className={styles.popularPostsList}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post}>
            <CartBtnNoSSR postId={post.id} />
          </PostCard>
        ))}
      </ul>
    </section>
  );
};
