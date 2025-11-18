import { useState } from 'react';

import { ADMIN_SERVER_BASE, CLIENT_SERVER_BASE } from 'consts/url';
import { useScreenSize } from '@common/hooks';
import { addBasketId } from 'store/HeaderData/headerSlice';
import { toggleModalOn } from 'store/Modal/modalSlice';

import { useAppDispatch, useAppSelector } from 'store/store';
import { useOrderDrawerActions } from 'components/PAGES/Posts/model/slice/orderDrawerSlice';
import { fetchOrder } from 'utils/fetchOrder';
import { useShowAlert } from '@common/hooks';

import { BitrixService } from '@common/services';
import { EXTRA_TYPE_ENUM } from '@common/enums';
import { selectUserName, selectUserPhone } from '@common/redux';

interface AddOrderOptions {
  distance?: number | null;
  userId?: number;
}

export const useAddOrder = () => {
  const [isLoading, setIsLoading] = useState(false);
  const name = useAppSelector(selectUserName);
  const phone = useAppSelector(selectUserPhone);

  const { showAlertSuccess, showAlertError } = useShowAlert();
  const dispatch = useAppDispatch();
  const isMobile = useScreenSize();
  const { setIsOrderDrawerOpen, setOrderDrawerChildren } =
    useOrderDrawerActions();

  const buildUrl = (distance?: number, userId?: number) => {
    const basePath = userId ? '/api/addOrderElForUser' : '/api/addOrderEl';
    const server = userId ? ADMIN_SERVER_BASE : CLIENT_SERVER_BASE;

    const fullUrl = `${server.replace(/\/$/, '')}${basePath}`;
    const url = new URL(fullUrl);

    if (userId) {
      url.searchParams.append('userId', String(userId));
    }
    if (distance && distance > 0) {
      url.searchParams.append('distance', String(distance));
    }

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
    showAlertError('Ошибка');
  };

  const addOrderElement = async (
    order: OrderElement,
    opts: AddOrderOptions = {},
  ) => {
    if (isLoading) return;

    setIsLoading(true);
    const url = buildUrl(opts.distance ?? undefined, opts.userId);

    try {
      const [data] = await Promise.all([
        fetchOrder(url, order),
        BitrixService.insertLead({
          COMMENTS: `[комментарий: ${order.eventTitle} ${order.comment}]; 
                     [дата: ${order.dateEvent}]; 
                     [объявление: ${order.idPost}];
                     [адрес: ${order.address}];
                     [имя заказчика: ${name}];
                     [телефон заказчика: ${phone}];`,
        }),
      ]);

      let idToAdd: number | null = null;

      if (data === 'Successfully') {
        idToAdd = order.idPost;
        showAlertSuccess(
          'Заказ подтверждён и ожидает ответа исполнителя, переходите в раздел заказов',
        );
      } else if (!Number.isNaN(+data) && +data >= 0) {
        idToAdd = +data;
      } else {
        showAlertError('Ошибка при добавлении заказа');
      }

      if (idToAdd !== null) {
        dispatch(addBasketId(idToAdd));

        handleSuccessUI();
      }
    } catch (error) {
      console.log('error', error);
      handleErrorUI();
    } finally {
      setIsLoading(false);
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
  extra: {
    title: string;
    type: EXTRA_TYPE_ENUM;
    idRatesAndService: number[];
  }[];
  idPost: number;
  people: number;
  quantity: number;
}
