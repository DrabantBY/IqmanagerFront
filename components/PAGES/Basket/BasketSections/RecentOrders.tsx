import { SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useWait } from "../../../../hooks/useWait";
import { useGetBasketQuery } from "../../../../store/api/iqmApi";
import { incrementBasketToggle } from "../../../../store/HeaderData/headerSlice";
import { AppState } from "../../../../store/store";
import TransparentBtn from "../../../UI/Buttons/TransparentBtn";
import ErrorContainer from "../../../UI/Errors/ErrorContainer";
import LoaderAbsolute from "../../../UI/Loaders/LoaderAbsolute";
import BasketCard from "../BasketCard/BasketCard";
import { OrderStatusEnum } from "../BasketPageContainer";
import OrdersGrid from "../OrdersGrid";

const RecentOrders = () => {
  const header = useSelector((state: AppState) => state.header);
  const isLoggedIn = header.isLoggedIn;
  const { t } = useTranslation("basket");
  const [currentTime, setCurrentTime] = useState(() => {
    return Number(new Date());
  });

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentTime((val) => val + 1000),
      1000
    );
    return () => {
      clearInterval(interval);
    };
  }, []);
  const { wait } = useWait();

  const {
    data,
    isLoading: loading,
    isFetching,
    error,
  } = useGetBasketQuery(
    {
      ids: isLoggedIn ? null : header.data.basketIds,
      refetchToggle: header.refetchBasketToggle,
      orderStatuses: [
        OrderStatusEnum.WAITING_EXECUTION,
        OrderStatusEnum.WAITING_PAYMENT,
        OrderStatusEnum.WAITING_PERFORMER,
        OrderStatusEnum.ADVANCE_PAID,
      ],
    },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    }
  );
  const isLoading = loading || isFetching;

  // to no longer show orders which dateEvent is before now
  const filteredOrders =
    data && data.length > 0
      ? data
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

  const dispatch = useDispatch();
  const handleUpdate = () => {
    dispatch(incrementBasketToggle());
  };

  return (
    <div className="w-full h-auto">
      {data && data.length > 0 && (
        <div className="flex w-fit items-baseline space-x-6">
          <div className="text-sm w-full mb-6 text-slate-500/80">
            {t("quantity")}: {filteredOrders.length}
          </div>
          <div>
            <TransparentBtn
              title={t("update")}
              handleClick={handleUpdate}
              loading={isLoading || isFetching}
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
        (data && data.length < 1)) &&
        !wait && (
          <ErrorContainer
            title={t("nothing-here")}
            icon={<SearchIcon />}
          ></ErrorContainer>
        )}
      {error && !wait && (
        <ErrorContainer
          title={t("load-err")}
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
