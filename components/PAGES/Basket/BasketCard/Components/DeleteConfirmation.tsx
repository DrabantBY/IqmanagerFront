import { Dispatch, SetStateAction } from 'react';

import { CLIENT_SERVER_BASE } from '../../../../../consts/url';
import {
  incrementBasketToggle,
  setBasketIds,
} from 'store/HeaderData/headerSlice';

import { AppState, useAppDispatch, useAppSelector } from 'store/store';
import Button from '../../../../UI/Buttons/Button';
import { IBasketItem } from '../../BasketPageContainer';
import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';
import { useDeleteOrderElementMutation } from 'store/api/adminBasketApi';
import { useShowAlert } from '@common/hooks';
import { selectUserLogged, selectUserRole } from '@common/redux';

const DeleteConfirmation = ({
  basketItem,
  setShowDeleteConfirmation,
  refetch,
}: {
  basketItem: IBasketItem;
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
  refetch?: () => void;
}) => {
  const logged = useAppSelector(selectUserLogged);
  const role = useAppSelector(selectUserRole);
  const isAdmin = isAdminForBasketRole(role);
  const [deleteOrderElement] = useDeleteOrderElementMutation();

  const basketIds = useAppSelector(
    (state: AppState) => state.header.data.basketIds,
  );

  const dispatch = useAppDispatch();
  const { showAlertError } = useShowAlert();
  const handleDeleteOrder = async () => {
    const deleteLoggedInOrderElement = async () => {
      try {
        if (isAdmin) {
          const res = await deleteOrderElement({ id: basketItem.id }).unwrap();
          if (res !== 'Successfully') {
            console.error(res);
          }
          dispatch(incrementBasketToggle());
        } else {
          const res = await fetch(`${CLIENT_SERVER_BASE}/api/delElOr`, {
            method: 'DELETE',
            credentials: 'include',
            body: JSON.stringify([basketItem.id]),
            headers: {
              'Content-Type': 'application/json',
            },
          });

          if (res.ok) {
            dispatch(incrementBasketToggle());
          } else {
            throw new Error();
          }
        }
      } catch (error) {
        showAlertError('Не удалось удалить заказ');
      } finally {
        refetch?.();
      }
    };

    const deleteOfflineOrderElement = async () => {
      dispatch(setBasketIds(basketIds.filter((id) => id !== basketItem.id)));
    };

    if (logged) {
      await deleteLoggedInOrderElement();
    } else {
      deleteOfflineOrderElement();
    }

    setShowDeleteConfirmation(false);
  };
  return (
    <div className="absolute animate-fadein top-0 left-0 bottom-0 z-20 w-full h-full bg-white flex flex-col items-center justify-center">
      <div className="mb-4 text-sm">Вы уверены, что хотите удалить заказ?</div>
      <div className="flex gap-x-4">
        <Button
          onClick={handleDeleteOrder}
          title="Да"
          type="submit"
          style="FANCY"
          overwriteBtnStyle="w-[80px]"
        />
        <Button
          onClick={() => setShowDeleteConfirmation(false)}
          title="Нет"
          type="button"
          style="FANCY"
          overwriteBtnStyle="w-[80px]"
        />
      </div>
    </div>
  );
};

export default DeleteConfirmation;
