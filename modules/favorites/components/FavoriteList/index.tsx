import { FavoriteType } from '@favorites/types';
import { useFavoriteState } from '@favorites/hooks';

import styles from './styles.module.scss';

type FavoriteListProps = {
  posts: FavoriteType.Data[];
};

export const FavoriteList = ({ posts }: FavoriteListProps) => {
  const { state } = useFavoriteState(posts);

  return (
    <ul>
      {state.map((post) => (
        <li key={post.id}>{post.name}</li>
      ))}
    </ul>
  );
};
