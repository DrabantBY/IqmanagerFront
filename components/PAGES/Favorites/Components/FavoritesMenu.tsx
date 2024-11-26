import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFavoritesIds } from "../../../../store/HeaderData/headerSlice";
import { addNotification } from "../../../../store/Notifications/notificationsSlice";
import { AppState } from "../../../../store/store";

const FavoritesMenu = () => {
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const dispatch = useDispatch();
  const header = useSelector((state: AppState) => state.header);
  const isLoggedIn = header.isLoggedIn;
  const { t } = useTranslation("favorites");
  const handleDeleteAll = async () => {
    if (!isLoggedIn) {
      localStorage.setItem(
        "lsFavorites",
        JSON.stringify({
          ids: [],
        })
      );
      dispatch(setFavoritesIds([]));
    } else {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/delFavorites`,
          {
            method: "DELETE",
            credentials: "include",
          }
        );
        if (res.ok) {
          dispatch(setFavoritesIds([]));
        }
        setShowDeleteConfirmation(false);
      } catch (error) {
        dispatch(addNotification({ message: t("error"), styles: "ERROR" }));
      }
    }
  };
  useEffect(() => {
    setShowDeleteConfirmation(false);
  }, [header.isLoggedIn, header.data.basketCount, header.data.favoritesCount]);

  return (
    <div className="flex animate-fadein flex-col md:flex-row w-full h-auto  items-left justify-start md:items-center md:justify-start mb-6 md:mb-6 ">
      {header.data.favoritesCount > 0 && (
        <div className=" flex w-full items-center flex-col md:flex-row">
          <button
            className="btn-transparent self-start text-sm"
            onClick={() => {
              setShowDeleteConfirmation(!showDeleteConfirmation);
            }}
          >
            {t("delete-all")}
          </button>
          {showDeleteConfirmation && (
            <div className="flex w-fit items-center animate-fadein mt-3 md:mt-0 md:px-4  md:ml-3">
              <div className="">{t("are-you-sure")}</div>
              <div
                className="btn-primary ml-3"
                onClick={() => handleDeleteAll()}
              >
                {t("yes")}
              </div>
              <div
                className="btn-secondary ml-3"
                onClick={() => {
                  setShowDeleteConfirmation(false);
                }}
              >
                {t("no")}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FavoritesMenu;
