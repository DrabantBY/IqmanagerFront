import { FavoriteType } from '@favorites/types';
import { useFavoriteState } from '@favorites/hooks';

import styles from './styles.module.scss';
import { FavoriteCard } from '@favorites/components';

type FavoriteListProps = {
  posts: FavoriteType.Data[];
};

export const FavoriteList = ({ posts }: FavoriteListProps) => {
  const { state, deleteAll, deleteOne } = useFavoriteState(posts);
  console.log(state);
  return (
    <>
      <div className={styles.favoritesHeader}>
        <h1 className={styles.favoritesTitle} data-count={state.length}>
          Избранное
        </h1>
        <button
          className={styles.favoritesClear}
          type="button"
          onClick={deleteAll}
        >
          Очистить избранное
        </button>
      </div>
      <ul className={styles.favoritesList}>
        {state.map((post) => (
          <FavoriteCard key={post.id} favorite={post} callback={deleteOne} />
        ))}
      </ul>
    </>
  );
};
