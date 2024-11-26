import { useTranslation } from "next-i18next";
import React from "react";
import { IBasketItem, OrderStatusEnum } from "../../../BasketPageContainer";
import CountdownTimer from "./CountdownTimer";

const OrderNote = ({ basketItem }: { basketItem: IBasketItem }) => {
  const { t } = useTranslation("basket");
  switch (basketItem.status) {
    case OrderStatusEnum.CANCELLED_NOT_PAID:
      return (
        <div className="bg-red-100 p-3 w-full grid grid-cols-3  h-auto rounded-md text-sm text-left mt-3 ">
          <div className="w-full text-left col-span-1">{t("cancelled")}:</div>
          <div className="w-full  col-span-2 text-right">
            {t("advance-or-fullprice-not-paid")}
          </div>
        </div>
      );
    case OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE:
      return (
        <div className="bg-red-100 p-3 w-full grid grid-cols-3 h-auto rounded-md text-sm text-left mt-3 ">
          <div className="w-full text-left col-span-1">{t("cancelled")}:</div>
          <div className="w-full text-right col-span-2">
            {t("advance-paid-but-not-completely")}
          </div>
        </div>
      );
    case OrderStatusEnum.CANCELLED_BY_PERFORMER:
      return (
        <div className="bg-red-100 p-3 w-full grid grid-cols-3 h-auto rounded-md text-sm text-left mt-3 ">
          <div className="w-full text-left col-span-1">{t("cancelled")}:</div>
          <div className="w-full  col-span-2 text-right">
            {t("cancelled-by-performer")}
          </div>
        </div>
      );
    case OrderStatusEnum.REFUND_REQUESTED:
      return (
        <div className="bg-green-100 p-3 w-full flex items-center justify-center h-auto rounded-md text-sm mt-3 ">
          {t("refund-requested")}
        </div>
      );
    case OrderStatusEnum.EXECUTED:
      return (
        <div className="bg-green-100 p-3 w-full flex items-center justify-center h-auto rounded-md text-sm mt-3 ">
          {t("order-fulfilled")}
        </div>
      );
    case OrderStatusEnum.WAITING_EXECUTION:
      return (
        <div className="bg-green-100 p-3 w-full h-full flex items-center justify-center rounded-md text-sm mt-3 ">
          {t("waiting-fulfillment")}
        </div>
      );
    case OrderStatusEnum.WAITING_PERFORMER:
      return (
        <div className="bg-blue-100 p-3 w-full text-center h-auto rounded-md text-sm mt-3 ">
          <div>{t("wating-perf-confirm")}</div>
          {basketItem.dateEvent > 0 && (
            <>
              <div className="mt-3">{t("time-until-cancel")}:</div>
              <div className="w-fit mx-auto">
                <CountdownTimer basketItem={basketItem} />
              </div>
            </>
          )}
        </div>
      );
    case OrderStatusEnum.WAITING_PAYMENT:
      return (
        <div className="bg-blue-100 p-3 w-full text-center h-auto rounded-md text-sm mt-3 ">
          <div>{t("pay-order")}</div>
          <div className="mt-3">{t("time-until-cancel")}:</div>
          <div className="w-fit mx-auto">
            <CountdownTimer basketItem={basketItem} />
          </div>
        </div>
      );
    case OrderStatusEnum.ADVANCE_PAID:
      return (
        <div className="bg-blue-100 p-3 w-full text-center h-auto rounded-md text-sm mt-3 ">
          <div>{t("advance-paid-waiting-rest")}</div>
          <div className="mt-3">{t("time-until-cancel")}:</div>
          <div className="w-fit mx-auto">
            <CountdownTimer basketItem={basketItem} />
          </div>
        </div>
      );
  }
};

export default OrderNote;
