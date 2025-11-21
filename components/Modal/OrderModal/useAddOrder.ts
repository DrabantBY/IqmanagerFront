import { useState } from 'react';

import { ADMIN_SERVER_BASE, CLIENT_SERVER_BASE } from 'consts/url';

import { useAppDispatch, useAppSelector } from 'store/store';
import { fetchOrder } from 'utils/fetchOrder';
import { useShowAlert } from '@common/hooks';

import { toggleModalOff } from 'store/Modal/modalSlice';

import { BitrixService } from '@common/services';
import { EXTRA_TYPE_ENUM } from '@common/enums';
import {
  selectUserName,
  selectUserPhone,
  upsertDialogState,
} from '@common/redux';
import { DIALOG_TYPE_ENUM } from '@layout/enums';

interface AddOrderOptions {
  distance?: number | null;
  userId?: number;
}

export const useAddOrder = () => {
  const [isLoading, setIsLoading] = useState(false);
  const name = useAppSelector(selectUserName);
  const phone = useAppSelector(selectUserPhone);
  const { showAlertError } = useShowAlert();
  const dispatch = useAppDispatch();

  const buildUrl = (distance?: number | null, userId?: number) => {
    const searchParams = new URLSearchParams();

    if (userId) {
      searchParams.set('userId', `${userId}`);
    }

    if (distance && distance > 0) {
      searchParams.set('distance', `${distance}`);
    }

    return userId
      ? `${ADMIN_SERVER_BASE}/api/addOrderElForUser${searchParams}`
      : `${CLIENT_SERVER_BASE}/api/addOrderEl${searchParams}`;
  };

  const addOrderElement = async (
    order: OrderElement,
    opts: AddOrderOptions = {},
  ) => {
    if (isLoading) return;

    setIsLoading(true);
    const url = buildUrl(opts.distance, opts.userId);
    console.log(url);

    try {
      await Promise.all([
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
      dispatch(toggleModalOff());
      dispatch(upsertDialogState(DIALOG_TYPE_ENUM.ORDER));
    } catch {
      showAlertError('Ошибка при создания заказа');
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
