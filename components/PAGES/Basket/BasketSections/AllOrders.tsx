import { SearchIcon } from '@heroicons/react/outline';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useWait } from '../../../../hooks/useWait';
import { useGetBasketQuery } from '../../../../store/api/iqmApi';
import { AppState } from '../../../../store/store';
import ErrorContainer from '../../../UI/Errors/ErrorContainer';
import LoaderAbsolute from '../../../UI/Loaders/LoaderAbsolute';
import Pagination from '../../../UI/Pagination/Pagination';
import BasketCard from '../BasketCard/BasketCard';
import { OrderStatusEnum } from '../BasketPageContainer';
import OrdersGrid from '../OrdersGrid';

const AllOrders = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [ordersPerPage, _] = useState(10);
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const basketIds = useSelector(
    (state: AppState) => state.header.data.basketIds,
  );
  const refetchBasketToggle = useSelector(
    (state: AppState) => state.header.refetchBasketToggle,
  );

  const { wait } = useWait();

  const { data, isLoading, error } = useGetBasketQuery(
    {
      // ids: basketIds,
      // ids: isLoggedIn ? undefined : basketIds,
      refetchToggle: refetchBasketToggle,
      // orderStatuses: [
      // OrderStatusEnum.WAITING_USER,
      // OrderStatusEnum.WAITING_EXECUTION,
      // OrderStatusEnum.WAITING_PAYMENT,
      // OrderStatusEnum.WAITING_PERFORMER,
      // OrderStatusEnum.ADVANCE_PAID,
      // OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE,
      // OrderStatusEnum.REFUND_REQUESTED,
      // ],
      page: currentPage,
      size: ordersPerPage,
    },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    },
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  return (
    <div className="w-full h-auto">
      {data && data.basket.length > 0 && (
        <div className="text-sm w-full mb-6 text-slate-500/80">
          Количество: {data.size}
        </div>
      )}
      {data && data.basket.length > 0 && !wait && (
        <div className="animate-fadein w-full">
          <OrdersGrid>
            {data.basket.map((item, index) => (
              <BasketCard key={`basket-item-${index}`} basketItem={item} />
            ))}
          </OrdersGrid>
          {data.size > ordersPerPage && (
            <Pagination
              currentPage={currentPage}
              totalSize={data.size}
              elemsPerPage={ordersPerPage}
              handlePageChange={handlePageChange}
            />
          )}
        </div>
      )}
      {data && data.basket.length < 1 && !wait && (
        <ErrorContainer
          title="Тут ничего нет"
          icon={<SearchIcon />}
        ></ErrorContainer>
      )}
      {error && !wait && (
        <ErrorContainer
          title="Ошибка загрузки"
          icon={<SearchIcon />}
        ></ErrorContainer>
      )}
      {(isLoading || wait) && (
        <div className="relative w-full h-full min-h-[500px]">
          <LoaderAbsolute size="lg" borderColor="border-slate-300/80" />
        </div>
      )}
    </div>
  );
};

export default AllOrders;
