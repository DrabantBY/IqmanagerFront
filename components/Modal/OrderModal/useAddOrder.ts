import { useTranslation } from 'next-i18next';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CLIENT_SERVER_BASE } from '../../../consts/url';
import { addLSOrderElement } from '../../../hooks/lsBasket/LSBasket';
import { useDeviceDetect } from '../../../hooks/useDeviceDetect';
import { addBasketId } from '../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../store/Modal/modalSlice';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { ExtraTypesEnum } from '../../../store/Posts/postByIdSlice';
import { AppState, useAppDispatch } from '../../../store/store';
import { useOrderDrawerActions } from '../../PAGES/Posts/model/slice/orderDrawerSlice';

export const useAddOrder = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation('modals');
  const header = useSelector((state: AppState) => state.header);
  const dispatch = useAppDispatch();

  const { setIsOrderDrawerOpen, setOrderDrawerChildren } =
    useOrderDrawerActions();
  const isMobile = useDeviceDetect();

  const addLoggedInOrderElement = async (
    order: OrderElement,
    distance?: number,
  ) => {
    setIsLoading(true);
    let url: string;
    try {
      if (distance && distance > 0) {
        url = `${CLIENT_SERVER_BASE}/api/addOrderEl?distance=${distance}`;
      } else {
        url = `${CLIENT_SERVER_BASE}/api/addOrderEl`;
      }
      const res = await fetch(`${url}`, {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify(order),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await res.text();
      if (data === 'Successfully') {
        dispatch(addBasketId(order.idPost));
        if (isMobile) {
          setOrderDrawerChildren('SUCCESS_ORDER_MODAL');
        } else {
          dispatch(toggleModalOn('ORDER_SUCCESS'));
        }
      } else if (parseInt(data) >= 0) {
        addLSOrderElement(parseInt(data));
        dispatch(addBasketId(parseInt(data)));
        if (isMobile) {
          setOrderDrawerChildren('SUCCESS_ORDER_MODAL');
        } else {
          dispatch(toggleModalOn('ORDER_SUCCESS'));
        }
      } else {
        throw new Error('Ошибка при добавлении заказа в корзину');
      }
    } catch (error) {
      if (isMobile) {
        setIsOrderDrawerOpen(false);
      }
      dispatch(
        addNotification({
          message: t('error'),
          styles: 'ERROR',
        }),
      );
    }
    setIsLoading(false);
  };
  const addOfflineOrderElement = async (
    order: OrderElement,
    distance?: number,
  ) => {
    setIsLoading(true);
    let url: string;
    try {
      if (distance && distance > 0) {
        url = `${CLIENT_SERVER_BASE}/api/addOrderEl?distance=${distance}`;
      } else {
        url = `${CLIENT_SERVER_BASE}/api/addOrderEl`;
      }
      const res = await fetch(`${url}`, {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify(order),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await res.text();
      if (parseInt(data) >= 0) {
        addLSOrderElement(parseInt(data));
        dispatch(addBasketId(parseInt(data)));
        if (isMobile) {
          setOrderDrawerChildren('SUCCESS_ORDER_MODAL');
        } else {
          dispatch(toggleModalOn('ORDER_SUCCESS'));
        }
      }
      if (data === 'Error during add') {
        throw new Error('Ошибка при добавлении заказа в корзину');
      }
    } catch (error) {
      if (isMobile) {
        setIsOrderDrawerOpen(false);
      }
      dispatch(
        addNotification({
          styles: 'ERROR',
          message: t('error'),
        }),
      );
    }
    setIsLoading(false);
  };

  // adding to basket results in either "Successfully" response if user is logged in; of "${id}" response if user is not logged in
  const addOrderElement = async (
    order: OrderElement,
    distance?: number | null,
  ) => {
    if (isLoading) {
      return;
    }
    if (header.isLoggedIn) {
      await addLoggedInOrderElement(order, distance ?? undefined);
    } else {
      await addOfflineOrderElement(order, distance ?? undefined);
    }
  };

  return { addOrderElement, isLoading };
};

export interface OrderElement {
  address: string;
  comment: string;
  dateEvent: number | string;
  duration: number;
  eventTitle: string;
  extra: { title: string; type: ExtraTypesEnum; idRatesAndService: number[] }[];
  idPost: number;
  people: number;
  quantity: number;
}
