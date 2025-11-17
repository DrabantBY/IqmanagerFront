import type { PostType } from '@common/types';

import { PostCard, CartSwitch } from '@common/components';

import styles from './styles.module.scss';

type SearchCardsProps = {
  posts: PostType.Card[];
  categoryId?: string | number;
};

export const SearchCards = ({ posts, categoryId = -1 }: SearchCardsProps) => {
  return (
    <ul className={styles.searchCards}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} categoryId={categoryId}>
          <CartSwitch postId={post.id} />
        </PostCard>
      ))}
    </ul>
  );
};
