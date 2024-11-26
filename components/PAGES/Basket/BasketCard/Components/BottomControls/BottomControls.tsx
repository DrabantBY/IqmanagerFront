import React, { Dispatch, SetStateAction } from 'react';
import { useDispatch } from 'react-redux';
import {
  modalSlice,
  toggleModalOn,
} from '../../../../../../store/Modal/modalSlice';
import Button from '../../../../../UI/Buttons/Button';
import { IBasketItem, OrderStatusEnum } from '../../../BasketPageContainer';
import OrderNote from './OrderNote';
import { basketAction } from '../../../../../../store/Basket/BasketSlice';
// import { useRequestRefundQuery } from '../../../../../../store/api/iqmApi';
// import FeedbackForm from "../../../../../Modal/PerformerData/Forms/FeedbackForm";

const BottomControls = ({
  setShowDeleteConfirmation,
  basketItem,
  
}: {
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
  basketItem: IBasketItem;
}) => {

  const dispatch = useDispatch();
  // const { data, isLoading } = useRequestRefundQuery(basketItem.id);

  const openFeedbackForm = () => {
    dispatch(basketAction.setId(basketItem.id));
    dispatch(modalSlice.actions.toggleModalOn());
    dispatch(toggleModalOn('FEEDBACK_FORM'));
  };

  // const handleOrder = () => {
  //   dispatch(modalSlice.actions.setOrderData({ data: basketItem }));
  //   dispatch(toggleModalOn('PURCHASE'));
  // };
  return (
    <div className="flex justify-between gap-x-4">
      <OrderNote basketItem={basketItem} />
      <div className="flex self-end h-[44px] gap-x-2">
        {basketItem.status === OrderStatusEnum.EXECUTED && (
          <Button
            type="button"
            style="GHOST"
            overwriteBtnStyle="w-fit"
            title={'Оставить отзыв'}
            onClick={openFeedbackForm}
          />
        )}
        {/* {(basketItem.status === OrderStatusEnum.ADVANCE_PAID ||
          basketItem.status === OrderStatusEnum.EXECUTED ||
          basketItem.status === OrderStatusEnum.EXECUTED_REVIEWED ||
          basketItem.status === OrderStatusEnum.WAITING_EXECUTION ||
          basketItem.status === OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE ||
          basketItem.status === OrderStatusEnum.CANCELLED_BY_PERFORMER) && (
          <Button
            type="button"
            style="FANCY"
            overwriteBtnStyle="w-fit"
            title={'Запросить возврат'}
            onClick={}
          />
        )} */}
        {(basketItem.status === OrderStatusEnum.WAITING_PERFORMER ||
          basketItem.status === OrderStatusEnum.WAITING_PAYMENT) && (
          <Button
            type="button"
            style="FANCY"
            title="Отменить заказ"
            onClick={() => setShowDeleteConfirmation(true)}
          />
          // <button
          //   onClick={() => setShowDeleteConfirmation(true)}
          //   className="rounded-full transition-colors shrink-0 h-9 w-9 flex items-center justify-center hover:bg-slate-50"
          // >
          //   <TrashIcon className="h-5 w-5 text-slate-500/70" />
          // </button>
        )}
        {/* {(basketItem.status === OrderStatusEnum.WAITING_PAYMENT ||
          basketItem.status === OrderStatusEnum.ADVANCE_PAID) && (
          <div className="w-fit">
            <Button style="FANCY" onClick={handleOrder} title={t('pay')} />
          </div>
        )} */}
      </div>
      {/* <Button
          style="TRANSPARENT"
          overwriteBtnStyle="w-fit"
          title={t('details')}
          onClick={handleOrder}
        /> */}

      {/* <div className="w-full h-9 mt-3 flex justify-between items-left">
        <CustomButton
          style="TRANSPARENT"
          overwriteBtnStyle="w-fit"
          title={"Оставить отзыв"}
          onClick={openFeedbackForm}
          onClick={() => {
          openFeedbackForm();}}
        /> */}

      {/* <button
        onClick={() => dispatch(toggleModalOn("FEEDBACKFORM"))}
        className="btn-primary"
      >
        open form
      </button> */}
    </div>
  );
};

export default BottomControls;
