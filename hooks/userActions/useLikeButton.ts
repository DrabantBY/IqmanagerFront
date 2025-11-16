import { useState } from 'react';
import { useAppSelector } from 'store/store';
import { CLIENT_SERVER_BASE } from '../../consts/url';

import { addFavoriteId, removeFavoriteId } from 'store/HeaderData/headerSlice';

import { useAppDispatch } from 'store/store';
import { checkLocalStorage } from '../useCheckLocalStorage';
import { useShowAlert } from '@common/hooks';
import { selectUserLogged, selectUserFavorites } from '@common/redux';

export const useLikeButton = () => {
  const [isFetching, setIsFetching] = useState(false);
  const { showAlertError } = useShowAlert();
  checkLocalStorage();
  const logged = useAppSelector(selectUserLogged);
  const favoritesIds = useAppSelector(selectUserFavorites) ?? [];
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
        showAlertError('Не удалось добавить в избранное');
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
        showAlertError('Не удалось удалить из избранного');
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
    dispatch(addFavoriteId(id));
  };

  const dislikeLoggedOut = (id: number) => {
    dispatch(removeFavoriteId(id));
  };

  const handleLikeClick = (id: number) => {
    if (logged) {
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
