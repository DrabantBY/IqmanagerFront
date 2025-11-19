import { NoData } from '@common/components';

import { FavoriteCard } from '@favorites/components';
import { useFavoriteState } from '@favorites/hooks';

import styles from './styles.module.scss';

export const FavoriteList = () => {
  const { state, deleteAll, deleteOne } = useFavoriteState();

  return state.length > 0 ? (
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
  ) : (
    <NoData />
  );
};
