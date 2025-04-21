import { FC } from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../../../../../../../store/Modal/modalSlice';
import { selectOrder } from '../../../../../../../store/Orders/ordersSlice';
import Button from '../../../../../../UI/Buttons/Button';
import { Order } from '../../model/types/performerOrders';
import { mapOrderToTakeOrderStatusNumber } from '../../model/utils/mapOrderStatus';
import PerformerOrderCard from '../PerformerOrderCard/PerformerOrderCard';

interface OrdersListProps {
  orders: Order[];
  isTakeOrderLoading?: boolean;
  handleOrder: (
    id: number,
    status: number,
    options?: { error: string; errorMessage: string },
  ) => Promise<void>;
}

export const OrdersList: FC<OrdersListProps> = ({
  orders,
  isTakeOrderLoading,
  handleOrder,
}) => {
  const dispatch = useDispatch();

  const handleOrderClick = (order: Order) => {
    dispatch(selectOrder(order));
    dispatch(toggleModalOn('PERFORMER_ORDER_INFO'));
  };

  return (
    <div className="animate-fadein w-full py-4 flex flex-col gap-y-5">
      {orders?.map((order: Order) => {
        const isDisabledForTakeOrder =
          order.status === 'EXECUTED' ||
          order.status === 'EXECUTED_REVIEWED' ||
          order.status === 'REFUND_REQUESTED' ||
          order.status === 'CANCELLED_BY_PERFORMER' ||
          order.status === 'CANCELLED_NOT_PAID';

        return (
          <div
            className="flex md:flex-col sm:flex-row gap-y-2 bg-white rounded-iqXS pb-6 px-2"
            key={`order-${order.id}`}
          >
            <div
              onClick={() => handleOrderClick(order)}
              className="cursor-pointer"
            >
              <PerformerOrderCard order={order} key={order.id} />
            </div>

            {order.status === 'WAITING_PERFORMER' && (
              <div className="flex flex-wrap gap-y-2 gap-x-2 justify-between items-center">
                <Button
                  type="button"
                  style="FANCY"
                  title="Взять в работу на весь день"
                  disabled={isDisabledForTakeOrder || isTakeOrderLoading}
                  onClick={() =>
                    handleOrder(
                      order.id,
                      mapOrderToTakeOrderStatusNumber('BUSY'),
                    )
                  }
                />
                <Button
                  type="button"
                  style="FANCY"
                  title="Взять в работу, но не на весь день"
                  disabled={isDisabledForTakeOrder || isTakeOrderLoading}
                  onClick={() =>
                    handleOrder(
                      order.id,
                      mapOrderToTakeOrderStatusNumber('NOT_FULLY_OCCUPIED'),
                    )
                  }
                />
                <Button
                  type="button"
                  style="FANCY"
                  title="Отказаться от заказа"
                  disabled={isDisabledForTakeOrder || isTakeOrderLoading}
                  onClick={() =>
                    handleOrder(
                      order.id,
                      mapOrderToTakeOrderStatusNumber('CANCELLED_BY_PERFORMER'),
                    )
                  }
                />
              </div>
            )}

            {(order.status === 'EXECUTED' ||
              order.status === 'WAITING_EXECUTION') && (
              <div className="flex flex-wrap gap-y-2 gap-x-2 justify-end items-center">
                <Button
                  type="button"
                  style="FANCY"
                  disabled={order.status === 'EXECUTED'}
                  title="Заказ исполнен"
                  onClick={() =>
                    handleOrder(
                      order.id,
                      mapOrderToTakeOrderStatusNumber('EXECUTED'),
                      {
                        error: "Time has't come yet",
                        errorMessage: 'Время исполнения заказа еще не истекло',
                      },
                    )
                  }
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
