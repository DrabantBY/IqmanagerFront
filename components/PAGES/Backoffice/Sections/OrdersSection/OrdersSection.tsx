import React, { useState } from 'react';

import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { LoaderMain } from '../../../../UI/Loaders/LoaderMain';
import Pagination from '../../../../UI/Pagination/Pagination';
import { OrdersList } from './components/OrderList/OrdersList';
import {
  useGetPerformerOrdersQuery,
  useTakeOrderMutation,
} from './model/api/backOfficePerformerOrders';

import { useShowAlert } from '@common/hooks';

const OrdersSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [ordersPerPage, _] = useState(10);
  const { data, isLoading, error, refetch } = useGetPerformerOrdersQuery({
    page: currentPage,
    size: ordersPerPage,
  });

  const orders = data?.orders ?? [];
  const totalOrders = data?.size ?? 0;

  const [takeOrder, { isLoading: isTakeOrderLoading }] = useTakeOrderMutation();

  const showAlert = useShowAlert();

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
        if (options?.error && options?.errorMessage && res === options?.error) {
          throw new Error(options.errorMessage);
        } else {
          throw new Error('Не удалось обработать заказ');
        }
      } else {
        showAlert({
          message: 'Заказ успешно обработан',
          type: 'SUCCESS',
          delay: 8000,
        });

        refetch();
      }
    } catch (e) {
      const errorMessage =
        options && e.message === options.error
          ? options.errorMessage
          : (e.message ?? 'Ошибка');

      showAlert({
        message: errorMessage,
        type: 'ERROR',
        delay: 8000,
      });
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
