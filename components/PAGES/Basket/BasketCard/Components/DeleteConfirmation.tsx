import { useTranslation } from 'next-i18next';
import React, { Dispatch, SetStateAction } from 'react';
import { useSelector } from 'react-redux';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';
import {
  incrementBasketToggle,
  setBasketIds,
} from '../../../../../store/HeaderData/headerSlice';
import { addNotification } from '../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../store/store';
import Button from '../../../../UI/Buttons/Button';
import { IBasketItem } from '../../BasketPageContainer';

const DeleteConfirmation = ({
  basketItem,
  setShowDeleteConfirmation,
}: {
  basketItem: IBasketItem;
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
}) => {
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const basketIds = useSelector(
    (state: AppState) => state.header.data.basketIds,
  );
  const { t } = useTranslation('basket');
  const dispatch = useAppDispatch();
  const handleDeleteOrder = async () => {
    const deleteLoggedInOrderElement = async () => {
      try {
        const res = await fetch(`${CLIENT_SERVER_BASE}/api/delElOr`, {
          method: 'DELETE',
          credentials: 'include',
          body: JSON.stringify([basketItem.id]),
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (res.ok) {
          // in order to refetch header data
          dispatch(incrementBasketToggle());
        } else {
          dispatch(
            addNotification({
              styles: 'ERROR',
              message: t('delete-order-fail'),
            }),
          );
        }
      } catch (error) {
        dispatch(
          addNotification({
            styles: 'ERROR',
            message: t('delete-order-fail'),
          }),
        );
      }
    };
    const deleteOfflineOrderElement = async () => {
      dispatch(setBasketIds(basketIds.filter((id) => id !== basketItem.id)));
    };

    if (isLoggedIn) {
      deleteLoggedInOrderElement();
    } else {
      deleteOfflineOrderElement();
    }
    setShowDeleteConfirmation(false);
  };
  return (
    <div className="absolute animate-fadein top-0 left-0 bottom-0 z-20 w-full h-full bg-white flex flex-col items-center justify-center">
      <div className="mb-4 text-sm">{t('are-you-sure-delete')}</div>
      <div className="flex gap-x-4">
        <Button
          onClick={handleDeleteOrder}
          title={t('yes')}
          type="submit"
          style="FANCY"
          overwriteBtnStyle="w-[80px]"
        />
        <Button
          onClick={() => setShowDeleteConfirmation(false)}
          title={t('no')}
          type="button"
          style="FANCY"
          overwriteBtnStyle="w-[80px]"
        />
      </div>
    </div>
  );
};

export default DeleteConfirmation;
