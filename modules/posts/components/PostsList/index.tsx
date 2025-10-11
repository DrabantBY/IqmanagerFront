import type { CommonType } from '@common/types';

import { PostCard } from '@common/components';

import styles from './styles.module.scss';

type PostsListProps = {
  posts: CommonType.Post[];
};

export const PostsList = ({ posts }: PostsListProps) => {
  return (
    <ul className={styles.postsList}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  );
};
