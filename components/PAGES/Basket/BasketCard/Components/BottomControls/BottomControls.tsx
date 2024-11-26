import { TrashIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import React, { Dispatch, SetStateAction } from "react";
import { useDispatch } from "react-redux";
import {
  modalSlice,
  toggleModalOn,
} from "../../../../../../store/Modal/modalSlice";
import FancyBtn from "../../../../../UI/Buttons/FancyBtn";
import { IBasketItem, OrderStatusEnum } from "../../../BasketPageContainer";
import OrderNote from "./OrderNote";

const BottomControls = ({
  setShowDeleteConfirmation,
  basketItem,
}: {
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
  basketItem: IBasketItem;
}) => {
  const { t } = useTranslation("basket");
  const dispatch = useDispatch();

  const handleOrder = () => {
    dispatch(modalSlice.actions.setOrderData({ data: basketItem }));
    dispatch(toggleModalOn("PURCHASE"));
  };
  return (
    <>
      <div className="w-full h-9 mt-3 flex justify-between items-center">
        <button className="btn-transparent" onClick={handleOrder}>
          {t("details")}
        </button>
        <div className="flex items-center space-x-4">
          {(basketItem.status === OrderStatusEnum.WAITING_PERFORMER ||
            basketItem.status === OrderStatusEnum.WAITING_PAYMENT) && (
            <button
              onClick={() => setShowDeleteConfirmation(true)}
              className="rounded-full transition-colors shrink-0 h-9 w-9 flex items-center justify-center hover:bg-slate-50"
            >
              <TrashIcon className="h-5 w-5 text-slate-500/70" />
            </button>
          )}
          {(basketItem.status === OrderStatusEnum.WAITING_PAYMENT ||
            basketItem.status === OrderStatusEnum.ADVANCE_PAID) && (
            <div className="w-fit">
              <FancyBtn onClick={handleOrder} title={t("pay")} />
            </div>
          )}
        </div>
      </div>
      <OrderNote basketItem={basketItem} />
    </>
  );
};

export default BottomControls;
