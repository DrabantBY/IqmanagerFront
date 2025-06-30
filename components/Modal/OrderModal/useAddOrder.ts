import { useState } from 'react';
import { useTranslation } from 'next-i18next';
import { useSelector } from 'react-redux';
import { ADMIN_SERVER_BASE, CLIENT_SERVER_BASE } from 'consts/url';
import { useDeviceDetect } from 'hooks/useDeviceDetect';
import { addBasketId } from 'store/HeaderData/headerSlice';
import { toggleModalOn } from 'store/Modal/modalSlice';
import { addNotification } from 'store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from 'store/store';
import { useOrderDrawerActions } from 'components/PAGES/Posts/model/slice/orderDrawerSlice';
import { addLSOrderElement } from 'hooks/lsBasket/LSBasket';
import { fetchOrder } from 'utils/fetchOrder';
import { ExtraTypesEnum } from 'store/Posts/postByIdSlice';


interface AddOrderOptions {
  distance?: number | null;
  userId?: number;
}

export const useAddOrder = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation('modals');

  const header         = useSelector((s: AppState) => s.header);
  const dispatch       = useAppDispatch();
  const isMobile       = useDeviceDetect();
  const { setIsOrderDrawerOpen, setOrderDrawerChildren } =
    useOrderDrawerActions();

    const buildUrl = (distance?: number, userId?: number) => {
      const basePath = userId ? '/api/addOrderElForUser' : '/api/addOrderEl';
      const server = userId ? ADMIN_SERVER_BASE : CLIENT_SERVER_BASE;

      const url = new URL(basePath, server.endsWith('/') ? server : server + '/');
      
      if (userId) {
        url.searchParams.append('userId', String(userId));
      }
      if (distance && distance > 0) {
        url.searchParams.append('distance', String(distance));
      }
      
      return url.toString();
      
  
      return url.toString();
    };

  const handleSuccessUI = () => {
    if (isMobile) {
      setOrderDrawerChildren('SUCCESS_ORDER_MODAL');
    } else {
      dispatch(toggleModalOn('ORDER_SUCCESS'));
    }
  };

  const handleErrorUI = () => {
    if (isMobile) setIsOrderDrawerOpen(false);
    dispatch(
      addNotification({
        styles: 'ERROR',
        message: t('error'),
      }),
    );
  };

  const addOrderElement = async (
    order: OrderElement,
    opts: AddOrderOptions = {},
  ) => {
    if (isLoading) return;

    setIsLoading(true);
    const url = buildUrl(opts.distance ?? undefined, opts.userId);

    try {
      const data = await fetchOrder(url, order);

      let idToAdd: number | null = null;
      let saveToLS = false;
      if (data === 'Successfully') {
        idToAdd = order.idPost;
      } else if (!Number.isNaN(+data) && +data >= 0) {
        idToAdd = +data;
        saveToLS = true;
      } else {
        throw new Error('Ошибка при добавлении заказа');
      }

      if (idToAdd !== null) {
        console.log('idToAdd', idToAdd);
        dispatch(addBasketId(idToAdd));
        if (saveToLS) addLSOrderElement(idToAdd);
        handleSuccessUI();
      }
    } catch(error) {
      console.log('error', error)
      handleErrorUI();
    } finally {
      setIsLoading(false);
    }
  };

  return { addOrderElement, isLoading };
}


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
