import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavoriteId,
  removeFavoriteId,
} from "../../store/HeaderData/headerSlice";
import { addNotification } from "../../store/Notifications/notificationsSlice";
import { AppState } from "../../store/store";
import { useLSFavorites } from "../lsFavorites/LSFavorites";
import { checkLocalStorage } from "../useCheckLocalStorage";

export const useLikeButton = () => {
  const [isFetching, setIsFetching] = useState(false);

  checkLocalStorage();
  const header = useSelector((state: AppState) => state.header);
  const { getLsFavoritesIds, setLsFavoritesIds } = useLSFavorites();
  const dispatch = useDispatch();
  const isLoggedIn = header.isLoggedIn;
  // ONLINE LOGIC
  const likeLoggedIn = (id: number) => {
    const fetchLike = async () => {
      setIsFetching(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/addF/${id}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (res.ok) {
        dispatch(addFavoriteId(id));
      } else {
        dispatch(
          addNotification({
            message: "Не удалось добавить в избранное",
            styles: "ERROR",
          })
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

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/deleteFav/${id}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (res.ok) {
        dispatch(removeFavoriteId(id));
      } else {
        dispatch(
          addNotification({
            message: "Не удалось удалить из избранного",
            styles: "ERROR",
          })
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
    setLsFavoritesIds([...getLsFavoritesIds(), id]);
    dispatch(addFavoriteId(id));
  };
  const dislikeLoggedOut = (id: number) => {
    setLsFavoritesIds(getLsFavoritesIds().filter((i) => i !== id));
    dispatch(removeFavoriteId(id));
  };

  const handleLikeClick = (id: number) => {
    if (isLoggedIn) {
      if (header.data.favoritesIds.includes(id)) {
        dislikeLoggedIn(id);
      } else {
        likeLoggedIn(id);
      }
    } else {
      if (header.data.favoritesIds.includes(id)) {
        dislikeLoggedOut(id);
      } else {
        likeLoggedOut(id);
      }
    }
  };

  return { handleLikeClick };
};
