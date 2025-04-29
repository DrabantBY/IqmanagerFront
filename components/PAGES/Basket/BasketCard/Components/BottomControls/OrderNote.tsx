import { useTranslation } from 'next-i18next';
import React from 'react';
import { PostTypes } from '../../../../../../store/Posts/postByIdSlice';
import { IBasketItem, OrderStatusEnum } from '../../../BasketPageContainer';
import CountdownTimer from './CountdownTimer';

const OrderNote = ({ basketItem }: { basketItem: IBasketItem }) => {
  const { t } = useTranslation('basket');

  switch (basketItem.status) {
    case OrderStatusEnum.CANCELLED_NOT_PAID:
      return (
        <div className="bg-iqRed p-3 w-[66%] grid grid-cols-3 h-auto rounded-md smallText text-left">
          <div className="w-full text-left col-span-1">{t('cancelled')}:</div>
          <div className="w-full col-span-2 text-right">
            {t('advance-or-fullprice-not-paid')}
          </div>
        </div>
      );
    case OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE:
      return (
        <div className="bg-iqRed p-3 w-[66%] grid grid-cols-3 h-auto rounded-md smallText text-left">
          <div className="w-full text-left col-span-1">{t('cancelled')}:</div>
          <div className="w-full text-right col-span-2">
            {t('advance-paid-but-not-completely')}
          </div>
        </div>
      );
    case OrderStatusEnum.CANCELLED_BY_PERFORMER:
      return (
        <div className="bg-iqRed p-3 w-[66%] grid grid-cols-3 h-auto rounded-md smallText text-left">
          <div className="w-full text-left col-span-1">{t('cancelled')}:</div>
          <div className="w-full  col-span-2 text-right">
            {t('cancelled-by-performer')}
          </div>
        </div>
      );
    case OrderStatusEnum.REFUND_REQUESTED:
      return (
        <div className="bg-iqGreen p-3 w-[66%] flex items-center justify-center h-auto rounded-md smallText">
          {t('refund-requested')}
        </div>
      );
    case OrderStatusEnum.EXECUTED:
      return (
        <div className="bg-iqGreen p-3 w-[66%] flex items-center justify-center h-auto rounded-md smallText">
          {t('order-fulfilled')}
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
          {t('waiting-fulfillment')}
        </div>
      );
    case OrderStatusEnum.WAITING_PERFORMER:
      return (
        <div className="bg-iqBlue p-3 w-[66%] text-center h-auto rounded-md smallText">
          <div>{t('wating-perf-confirm')}</div>
          {basketItem.postType !== PostTypes.PRODUCT && (
            <>
              <div className="mt-3 smallText">{t('time-until-cancel')}:</div>
              <div className="w-fit mx-auto">
                <CountdownTimer basketItem={basketItem} />
              </div>
            </>
          )}
        </div>
      );
    case OrderStatusEnum.WAITING_PAYMENT:
      return (
        <div className="bg-iqBlue p-3 w-[66%] text-center h-auto rounded-md smallText">
          <div>{t('pay-order')}</div>
          {basketItem.postType !== PostTypes.PRODUCT && (
            <>
              <div className="mt-3">{t('time-until-cancel')}:</div>
              <div className="w-fit mx-auto">
                <CountdownTimer basketItem={basketItem} />
              </div>
            </>
          )}
        </div>
      );
    case OrderStatusEnum.ADVANCE_PAID:
      return (
        <div className="bg-iqBlue p-3 w-[66%] text-center h-auto rounded-md smallText">
          <div>{t('advance-paid-waiting-rest')}</div>
          {basketItem.postType !== PostTypes.PRODUCT && (
            <>
              <div className="mt-3">{t('time-until-cancel')}:</div>
              <div className="w-fit mx-auto">
                <CountdownTimer basketItem={basketItem} />
              </div>
            </>
          )}
        </div>
      );
  }
};

export default OrderNote;
