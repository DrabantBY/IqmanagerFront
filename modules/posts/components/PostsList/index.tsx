import type { PostType } from '@common/types';

import { PostCard, CartSwitch } from '@common/components';

import styles from './styles.module.scss';

type PostsListProps = {
  posts: PostType.Card[];
  categoryId?: string | number;
};

export const PostsList = ({ posts, categoryId = -1 }: PostsListProps) => {
  return (
    <ul className={styles.postsList}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} categoryId={categoryId}>
          <CartSwitch postId={post.id} />
        </PostCard>
      ))}
    </ul>
  );
};
