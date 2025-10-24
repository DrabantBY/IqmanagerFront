import React, { Dispatch, SetStateAction } from 'react';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import Button from '../../../../../UI/Buttons/Button';
import { IBasketItem, OrderStatusEnum } from '../../../BasketPageContainer';
import OrderNote from './OrderNote';

import { useAppDispatch } from '../../../../../../store/store';

const BottomControls = ({
  setShowDeleteConfirmation,
  basketItem,
}: {
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
  basketItem: IBasketItem;
}) => {
  const dispatch = useAppDispatch();

  const openFeedbackForm = () => {
    dispatch(toggleModalOn('FEEDBACK_FORM'));
  };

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

        {(basketItem.status === OrderStatusEnum.WAITING_PERFORMER ||
          basketItem.status === OrderStatusEnum.WAITING_PAYMENT) && (
          <Button
            type="button"
            style="FANCY"
            title="Отменить заказ"
            onClick={() => setShowDeleteConfirmation(true)}
          />
        )}
      </div>
    </div>
  );
};

export default BottomControls;
