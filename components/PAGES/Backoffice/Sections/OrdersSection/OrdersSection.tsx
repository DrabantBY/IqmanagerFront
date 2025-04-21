import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../../../../store/Notifications/notificationsSlice';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { LoaderMain } from '../../../../UI/Loaders/LoaderMain';
import Pagination from '../../../../UI/Pagination/Pagination';
import { OrdersList } from './components/OrderList/OrdersList';
import {
  useGetPerformerOrdersQuery,
  useTakeOrderMutation,
} from './model/api/backOfficePerformerOrders';

const OrdersSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [ordersPerPage, _] = useState(10);
  const { orders, totalOrders, isLoading, error, refetch } =
    useGetPerformerOrdersQuery(
      {
        page: currentPage,
        size: ordersPerPage,
      },
      {
        selectFromResult: ({ data, isLoading, error }) => ({
          orders: data?.orders ?? [],
          totalOrders: data?.size ?? 0,
          isLoading,
          error,
          refetch,
        }),
      },
    );
  const [takeOrder, { isLoading: isTakeOrderLoading }] = useTakeOrderMutation();
  const dispatch = useDispatch();

  if (isLoading) {
    return <LoaderMain />;
  }

  if (error) {
    return <ErrorContainer title="Произошла ошибка при загрузке заказов" />;
  }

  const handleOrder = async (
    id: number,
    status: number,
    options?: { error: string; errorMessage: string },
  ) => {
    try {
      const res = await takeOrder({ orderId: id, status }).unwrap();
      if (res !== 'Successfully took order' && res !== 'order done') {
        if (options.error && options.errorMessage && res === options.error) {
          throw new Error(options.errorMessage);
        } else {
          throw new Error('Не удалось обработать заказ');
        }
      } else {
        dispatch(
          addNotification({
            message: 'Заказ успешно обработан',
            styles: 'SUCCESS',
          }),
        );
        refetch();
      }
    } catch (e) {
      const errorMessage =
        options && e.message === options.error
          ? options.errorMessage
          : (e.message ?? 'Ошибка');

      dispatch(
        addNotification({
          message: errorMessage,
          styles: 'ERROR',
        }),
      );
    }
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  return orders && orders.length > 0 ? (
    <>
      <OrdersList
        orders={orders}
        isTakeOrderLoading={isTakeOrderLoading}
        handleOrder={handleOrder}
      />
      {totalOrders > ordersPerPage && (
        <Pagination
          currentPage={currentPage}
          totalSize={totalOrders}
          elemsPerPage={ordersPerPage}
          handlePageChange={handlePageChange}
        />
      )}
    </>
  ) : (
    <p className="animate-fadein boldText text-center mx-auto mt-10">
      Заказы не найдены
    </p>
  );
};

export default OrdersSection;
