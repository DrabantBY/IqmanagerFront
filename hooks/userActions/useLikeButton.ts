import { useState } from 'react';
import { useSelector } from 'react-redux';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import {
  addFavoriteId,
  removeFavoriteId,
} from '../../store/HeaderData/headerSlice';
import { addNotification } from '../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../store/store';
import { useLSFavorites } from '../lsFavorites/LSFavorites';
import { checkLocalStorage } from '../useCheckLocalStorage';

export const useLikeButton = () => {
  const [isFetching, setIsFetching] = useState(false);

  checkLocalStorage();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const favoritesIds = useSelector(
    (state: AppState) => state.header.data.favoritesIds,
  );
  const { getLsFavoritesIds, setLsFavoritesIds } = useLSFavorites();
  const dispatch = useAppDispatch();

  // ONLINE LOGIC
  const likeLoggedIn = (id: number) => {
    const fetchLike = async () => {
      setIsFetching(true);
      const res = await fetch(`${CLIENT_SERVER_BASE}/api/addF/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (res.ok) {
        dispatch(addFavoriteId(id));
      } else {
        dispatch(
          addNotification({
            message: 'Не удалось добавить в избранное',
            styles: 'ERROR',
          }),
        );
      }
      setIsFetching(false);
    };
    if (isFetching) {
      return;
    }

    fetchLike();
  };
  const dislikeLoggedIn = (id: number) => {
    const fetchDislike = async () => {
      setIsFetching(true);

      const res = await fetch(`${CLIENT_SERVER_BASE}/api/deleteFav/${id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (res.ok) {
        dispatch(removeFavoriteId(id));
      } else {
        dispatch(
          addNotification({
            message: 'Не удалось удалить из избранного',
            styles: 'ERROR',
          }),
        );
      }
      setIsFetching(false);
    };
    if (isFetching) {
      return;
    }

    fetchDislike();
  };

  // OFFLINE LOGIC
  const likeLoggedOut = (id: number) => {
    const currentFavorites = getLsFavoritesIds() ?? [];
    setLsFavoritesIds([...currentFavorites, id]);
    dispatch(addFavoriteId(id));
  };

  const dislikeLoggedOut = (id: number) => {
    const currentFavorites = getLsFavoritesIds() ?? [];
    setLsFavoritesIds(currentFavorites.filter((i) => i !== id));
    dispatch(removeFavoriteId(id));
  };

  const handleLikeClick = (id: number) => {
    const favIds = favoritesIds ?? [];
    if (isLoggedIn) {
      if (favoritesIds.includes(id)) {
        dislikeLoggedIn(id);
      } else {
        likeLoggedIn(id);
      }
    } else {
      if (favoritesIds.includes(id)) {
        dislikeLoggedOut(id);
      } else {
        likeLoggedOut(id);
      }
    }
  };

  return { handleLikeClick };
};
