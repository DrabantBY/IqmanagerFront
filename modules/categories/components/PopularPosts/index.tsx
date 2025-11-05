import type { CommonType } from '@common/types';

import { PostCard, CartSwitch } from '@common/components';

import styles from './styles.module.scss';

interface PopularPostsProps {
  posts: CommonType.Post[];
}

export const PopularPosts = ({ posts }: PopularPostsProps) => {
  return (
    <section className={styles.popularPostsShell}>
      <h2 className={styles.popularPostsTitle}>Популярно сейчас</h2>

      <ul className={styles.popularPostsList}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post}>
            <CartSwitch postId={post.id} />
          </PostCard>
        ))}
      </ul>
    </section>
  );
};
