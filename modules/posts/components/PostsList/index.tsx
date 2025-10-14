import type { CommonType } from '@common/types';

import { PostCard, CartSwitch } from '@common/components';

import styles from './styles.module.scss';

type PostsListProps = {
  posts: CommonType.Post[];
};

export const PostsList = ({ posts }: PostsListProps) => {
  return (
    <ul className={styles.postsList}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post}>
          <CartSwitch postId={post.id} />
        </PostCard>
      ))}
    </ul>
  );
};
