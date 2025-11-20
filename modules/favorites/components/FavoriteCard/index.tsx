import type { MouseEvent } from 'react';
import type { FavoriteType } from '@favorites/types';

import Link from 'next/link';

import { memo } from 'react';

import { OrderBtn, Picture } from '@common/ui';
import { formatCurrency } from '@common/utils';

import StarIcon from 'public/assets/svg/star.svg';
import CloseIcon from 'public/assets/svg/close.svg';
import LikeIcon from 'public/assets/svg/like.svg';

import styles from './styles.module.scss';

type FavoriteCardProps = {
  favorite: FavoriteType.Data;
  callback: (e: MouseEvent<HTMLButtonElement>, id: number | string) => void;
};

export const FavoriteCard = memo(
  ({ favorite, callback }: FavoriteCardProps) => {
    return (
      <li>
        <Link
          className={styles.favoriteShell}
          href={{
            pathname: `/post/${favorite.id}`,
            query: { categoryId: 1665 },
          }}
        >
          <Picture
            classFigure={styles.favoriteFigure}
            classImage={styles.favoriteImage}
            src={favorite.zipImage}
          />

          <span className={styles.favoriteTitle}>{favorite.name}</span>

          <hr />

          <span className={styles.favoriteOptions}>
            <span className={styles.favoriteRating}>
              <StarIcon /> {favorite.stars}
            </span>

            {favorite.like ? (
              <span className={styles.favoriteLabel}>
                <LikeIcon />
              </span>
            ) : null}
          </span>

          <span className={styles.favoritePrice}>
            {formatCurrency(favorite.price, favorite.currency)}
          </span>

          <span className={styles.favoriteControls}>
            <OrderBtn
              className={styles.favoriteOrderAction}
              postId={favorite.id}
              label="заказать"
            />

            <button
              className={styles.favoriteRemoveAction}
              type="button"
              onClick={(e) => callback(e, favorite.id)}
            >
              <CloseIcon width={20} height={20} />
            </button>
          </span>
        </Link>
      </li>
    );
  },
);
