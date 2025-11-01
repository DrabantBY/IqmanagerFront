import SearchIcon from 'public/assets/svg/search.svg';
import ErrorContainer from 'components/UI/Errors/ErrorContainer';
import LoaderAbsolute from 'components/UI/Loaders/LoaderAbsolute';

import { useState } from 'react';
import { useGetBasketQuery } from 'store/api/adminBasketApi';
import OrdersGrid from '../Basket/OrdersGrid';
import BasketCard from '../Basket/BasketCard/BasketCard';
import Pagination from '../../UI/Pagination/Pagination';

interface Props {
  userId: number;
  statuses?: readonly string[];
}

const PAGE_SIZE = 10;

const OrdersSection = ({ userId, statuses }: Props) => {
  const [page, setPage] = useState(0);

  const { data, isFetching, isError, refetch } = useGetBasketQuery(
    {
      userId,
      page,
      size: PAGE_SIZE,
      filter: statuses ? [...statuses] : undefined,
    },
    { skip: !userId },
  );

  const handlePageChange = (newPage: number) => setPage(newPage);

  if (isFetching)
    return (
      <div className="relative w-full h-full min-h-[500px]">
        <LoaderAbsolute size="lg" borderColor="border-slate-300/80" />
      </div>
    );

  if (isError)
    return <ErrorContainer title="Ошибка загрузки" icon={<SearchIcon />} />;

  if (!data || data.basket.length === 0)
    return <ErrorContainer title="Тут ничего нет" icon={<SearchIcon />} />;

  return (
    <div className="w-full h-auto">
      <div className="text-sm w-full mb-6 text-slate-500/80">
        Количество: {data.size}
      </div>

      <div className="animate-fadein w-full">
        <OrdersGrid>
          {data.basket.map((item, index) => (
            <BasketCard
              key={`basket-item-${index}`}
              basketItem={item}
              refetch={refetch}
            />
          ))}
        </OrdersGrid>

        {data.size > PAGE_SIZE && (
          <Pagination
            currentPage={page}
            totalSize={data.size}
            elemsPerPage={PAGE_SIZE}
            handlePageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default OrdersSection;
