import type { PostType } from '@common/types';

import { PostCard, CartSwitch } from '@common/components';

import styles from './styles.module.scss';

type PostsListProps = {
  posts: PostType.Card[];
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
