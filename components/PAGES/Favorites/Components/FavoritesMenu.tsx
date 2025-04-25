import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';
import { setFavoritesIds } from '../../../../store/HeaderData/headerSlice';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../store/store';
import Button from '../../../UI/Buttons/Button';

const FavoritesMenu = () => {
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const dispatch = useAppDispatch();

  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const basketCount = useSelector(
    (state: AppState) => state.header.data.basketCount,
  );
  const favoritesCount = useSelector(
    (state: AppState) => state.header.data.favoritesCount,
  );

  const { t } = useTranslation('favorites');

  const handleDeleteAll = async () => {
    if (!isLoggedIn) {
      localStorage.setItem(
        'lsFavorites',
        JSON.stringify({
          ids: [],
        }),
      );
      dispatch(setFavoritesIds([]));
    } else {
      try {
        const res = await fetch(`${CLIENT_SERVER_BASE}/api/delFavorites`, {
          method: 'DELETE',
          credentials: 'include',
        });
        if (res.ok) {
          dispatch(setFavoritesIds([]));
        }
        setShowDeleteConfirmation(false);
      } catch (error) {
        dispatch(addNotification({ message: t('error'), styles: 'ERROR' }));
      }
    }
  };
  const hide = () => {
    setShowDeleteConfirmation(false);
  };

  useEffect(() => {
    setShowDeleteConfirmation(false);
  }, [isLoggedIn, basketCount, favoritesCount]);

  return (
    <div className="flex animate-fadein flex-col md:flex-row w-full h-auto  items-left justify-start md:items-center md:justify-start mb-6 md:mb-6">
      {favoritesCount > 0 && (
        <div className=" flex w-full items-start flex-col md:flex-row">
          <Button
            type="button"
            style="FANCY"
            overwriteBtnStyle="self-start text-sm w-fit px-0"
            title="Удалить все"
            onClick={() => {
              setShowDeleteConfirmation(!showDeleteConfirmation);
            }}
          />
          {showDeleteConfirmation && (
            <div className="flex gap-x-3 w-auto items-start animate-fadein mt-3 md:mt-0 md:px-4 md:ml-3">
              <div className="w-max text">
                Вы уверены, что хотите удалить все избранные объявления?
              </div>
              <Button
                type="button"
                title="Да"
                onClick={handleDeleteAll}
                style="FANCY"
                overwriteBtnStyle="w-[80px]"
              />
              <Button
                title="Нет"
                type="button"
                onClick={hide}
                style="FANCY"
                overwriteBtnStyle="w-[80px]"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FavoritesMenu;
