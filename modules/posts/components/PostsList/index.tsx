import { PostsType } from '@posts/types';
import { PostsItem } from '@posts/components';

import styles from './styles.module.scss';

type PostsListPropsType = {
  posts: PostsType.Item[];
};

export const PostsList = ({ posts }: PostsListPropsType) => {
  return (
    <ul className={styles.postsList}>
      {posts.map((post) => (
        <PostsItem key={post.id} post={post} />
      ))}
    </ul>
  );
};
