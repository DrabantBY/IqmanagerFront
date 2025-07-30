import React from 'react';
import { PostTypes } from '../../../../../../store/Posts/postByIdSlice';
import { IBasketItem, OrderStatusEnum } from '../../../BasketPageContainer';
import { Clock } from './Clock';

const OrderNote = ({ basketItem }: { basketItem: IBasketItem }) => {
  switch (basketItem.status) {
    case OrderStatusEnum.CANCELLED_NOT_PAID:
      return (
        <div className="bg-iqRed p-3 w-[66%] grid grid-cols-3 h-auto rounded-md smallText text-left">
          <div className="w-full text-left col-span-1">Отменено:</div>
          <div className="w-full col-span-2 text-right">
            Не были внесены аванс или полная стоимость
          </div>
        </div>
      );
    case OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE:
      return (
        <div className="bg-iqRed p-3 w-[66%] grid grid-cols-3 h-auto rounded-md smallText text-left">
          <div className="w-full text-left col-span-1">Отменено:</div>
          <div className="w-full text-right col-span-2">
            "Просрочена оплата после внесения аванса
          </div>
        </div>
      );
    case OrderStatusEnum.CANCELLED_BY_PERFORMER:
      return (
        <div className="bg-iqRed p-3 w-[66%] grid grid-cols-3 h-auto rounded-md smallText text-left">
          <div className="w-full text-left col-span-1">Отменено:</div>
          <div className="w-full  col-span-2 text-right">
            Отменено исполнителем
          </div>
        </div>
      );
    case OrderStatusEnum.REFUND_REQUESTED:
      return (
        <div className="bg-iqGreen p-3 w-[66%] flex items-center justify-center h-auto rounded-md smallText">
          Запрошен возврат
        </div>
      );
    case OrderStatusEnum.EXECUTED:
      return (
        <div className="bg-iqGreen p-3 w-[66%] flex items-center justify-center h-auto rounded-md smallText">
          Заказ выполнен
        </div>
      );
    case OrderStatusEnum.EXECUTED_REVIEWED:
      return (
        <div className="bg-iqGreen p-3 w-[66%] flex items-center justify-center h-auto rounded-md smallText">
          Заказ выполнен и оценен
        </div>
      );
    case OrderStatusEnum.WAITING_EXECUTION:
      return (
        <div className="bg-iqGreen p-3 w-[66%] h-full flex items-center justify-center rounded-md smallText">
          Ожидает исполнения
        </div>
      );
    case OrderStatusEnum.WAITING_PERFORMER:
      return (
        <div className="bg-iqBlue p-3 w-[66%] text-center h-auto rounded-md smallText">
          <div>Ожидаем подтверждение исполнителем</div>
          {basketItem.postType !== PostTypes.PRODUCT && (
            <>
              <div className="mt-3 smallText">До отмены заказа осталось:</div>
              <div className="w-fit mx-auto">
                <Clock id={basketItem.id} status={basketItem.status} />
              </div>
            </>
          )}
        </div>
      );
    case OrderStatusEnum.WAITING_PAYMENT:
      return (
        <div className="bg-iqBlue p-3 w-[66%] text-center h-auto rounded-md smallText">
          <div>Оплатите заказ</div>
          {basketItem.postType !== PostTypes.PRODUCT && (
            <>
              <div className="mt-3">До отмены заказа осталось:</div>
              <div className="w-fit mx-auto">
                <Clock id={basketItem.id} status={basketItem.status} />
              </div>
            </>
          )}
        </div>
      );
    case OrderStatusEnum.ADVANCE_PAID:
      return (
        <div className="bg-iqBlue p-3 w-[66%] text-center h-auto rounded-md smallText">
          <div>Внесен аванс. Оплатите оставшуюся часть цены</div>
          {basketItem.postType !== PostTypes.PRODUCT && (
            <>
              <div className="mt-3">До отмены заказа осталось:</div>
              <div className="w-fit mx-auto">
                <Clock id={basketItem.id} status={basketItem.status} />
              </div>
            </>
          )}
        </div>
      );
  }
};

export default OrderNote;
