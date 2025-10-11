import type { CommonType } from '@common/types';

import { PostCard } from '@common/components';

import styles from './styles.module.scss';

interface PopularPostsProps {
  posts: CommonType.Post[];
}

export const PopularPosts = ({ posts }: PopularPostsProps) => {
  return (
    <section className={styles.popularPostsShell}>
      <h1 className={styles.popularPostsTitle}>Популярно сейчас</h1>

      <ul className={styles.popularPostsList}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </ul>
    </section>
  );
};
