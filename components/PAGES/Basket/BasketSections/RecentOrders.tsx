import { SearchIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useWait } from '../../../../hooks/useWait';
import { useGetBasketQuery } from '../../../../store/api/iqmApi';
import { incrementBasketToggle } from '../../../../store/HeaderData/headerSlice';
import { AppState, useAppDispatch } from '../../../../store/store';
import Button from '../../../UI/Buttons/Button';
import ErrorContainer from '../../../UI/Errors/ErrorContainer';
import LoaderAbsolute from '../../../UI/Loaders/LoaderAbsolute';
import BasketCard from '../BasketCard/BasketCard';
import { OrderStatusEnum } from '../BasketPageContainer';
import OrdersGrid from '../OrdersGrid';

const RecentOrders = () => {
  const dispatch = useAppDispatch();
  const [currentPage, _] = useState(0);
  const [ordersPerPage, setOrdersPerPage] = useState(10);
  const basketIds = useSelector(
    (state: AppState) => state.header.data.basketIds,
  );
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const userName = useSelector((state: AppState) => state.header.data.name);

  const refetchBasketToggle = useSelector(
    (state: AppState) => state.header.refetchBasketToggle,
  );

  const { t } = useTranslation('basket');
  const [currentTime, setCurrentTime] = useState(() => {
    return Number(new Date());
  });

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentTime((val) => val + 1000),
      1000,
    );
    return () => {
      clearInterval(interval);
    };
  }, []);
  const { wait } = useWait();

  const { data, isLoading, isFetching, error } = useGetBasketQuery(
    {
      ids: isLoggedIn ? undefined : basketIds,
      refetchToggle: refetchBasketToggle,
      orderStatuses: [
        OrderStatusEnum.WAITING_PAYMENT,
        OrderStatusEnum.WAITING_PERFORMER,
        OrderStatusEnum.ADVANCE_PAID,
      ],
      page: currentPage,
      size: ordersPerPage,
    },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    },
  );

  useEffect(() => {
    if (data?.size && data?.size > ordersPerPage) {
      setOrdersPerPage(data.size);
    }
  }, [data, ordersPerPage]);

  // to no longer show orders which dateEvent is before now
  const filteredOrders =
    data && data.basket.length > 0
      ? data.basket
          .filter((order) => {
            const remainingTime = () => {
              const offset = new Date().getTimezoneOffset() * 60 * 1000;
              const total = order.dateEvent * 1000 - currentTime - offset;

              return {
                total,
              };
            };
            const { total } = remainingTime();

            if (total > 0 || !order.dateEvent) {
              return true;
            }
            return false;
          })
          .sort((a, b) => a.dateEvent - b.dateEvent)
      : null;

  const handleUpdate = () => {
    dispatch(incrementBasketToggle());
  };

  return (
    <div className="w-full h-auto">
      <div>
        <h3 className="boldText mb-4">Уважаемый(-ая) {userName},</h3>
        <p className="smallText mb-4">
          Ваша заявка отправлена исполнителю! Дождитесь, пожалуйста,
          подтверждения по СМС и/или электронной почте. Подтверждение обычно
          занимает не более часа. После этого зайдите снова в свой личный
          кабинет и проверьте статусы заявок. Заявки со статусом
          &quot;Отказано&quot; можно удалить и создать для них новый заказ, при
          необходимости. Заявки, оставшиеся без ответа, будут аннулированы
          автоматически. После ответов по всем заявкам и при наличии статусов
          &quot;Подтверждено&quot; вам будет предложено оплатить заказ.
        </p>
      </div>
      {data && data.basket.length > 0 && (
        <div className="flex w-fit h-10 items-center mb-6 space-x-6">
          <div className="smallText  text-iqGray">
            {t('quantity')}: {filteredOrders?.length ?? 0}
          </div>
          <div>
            {/* это кнопка обновить */}
            <Button
              style="TRANSPARENT"
              title={t('update')}
              onClick={handleUpdate}
              isLoading={isFetching}
              overwriteBtnStyle="w-fit h-fit px-0 "
            />
          </div>
        </div>
      )}

      {filteredOrders && filteredOrders.length > 0 && !wait && !isLoading && (
        <div className="animate-fadein w-full">
          <OrdersGrid>
            {filteredOrders.map((item, index) => (
              <BasketCard key={`basket-item-${index}`} basketItem={item} />
            ))}
          </OrdersGrid>
        </div>
      )}
      {((filteredOrders && filteredOrders.length < 1) ||
        (data && data.basket.length < 1)) &&
        !wait && (
          <ErrorContainer
            title={t('nothing-here')}
            icon={<SearchIcon />}
          ></ErrorContainer>
        )}
      {error && !wait && (
        <ErrorContainer
          title={t('load-err')}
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

export default RecentOrders;
