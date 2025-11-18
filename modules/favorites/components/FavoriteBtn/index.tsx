import { memo } from 'react';

import { useFavoriteSwitch } from '@favorites/hooks';

import HeartIcon from 'public/assets/svg/heart.svg';

import styles from './styles.module.scss';

type FavoriteBtnProps = {
  postId: number | string;
};

export const FavoriteBtn = memo(({ postId }: FavoriteBtnProps) => {
  const { isFavorite, switchFavorite } = useFavoriteSwitch(postId);

  return (
    <button
      className={
        isFavorite ? styles.favoriteRemoveAction : styles.favoriteInsertAction
      }
      type="button"
      onClick={switchFavorite}
    >
      <HeartIcon width={20} height={20} />
    </button>
  );
});
