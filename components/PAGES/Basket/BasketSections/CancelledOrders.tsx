import { SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { useSelector } from "react-redux";
import { useWait } from "../../../../hooks/useWait";
import { useGetBasketQuery } from "../../../../store/api/iqmApi";
import { AppState } from "../../../../store/store";
import ErrorContainer from "../../../UI/Errors/ErrorContainer";
import LoaderAbsolute from "../../../UI/Loaders/LoaderAbsolute";
import BasketCard from "../BasketCard/BasketCard";
import { OrderStatusEnum } from "../BasketPageContainer";
import OrdersGrid from "../OrdersGrid";

const CancelledOrders = () => {
  const header = useSelector((state: AppState) => state.header);
  const isLoggedIn = header.isLoggedIn;
  const { t } = useTranslation("basket");

  const { wait } = useWait();

  const { data, isLoading, error } = useGetBasketQuery(
    {
      ids: isLoggedIn ? null : header.data.basketIds,
      refetchToggle: header.refetchBasketToggle,
      orderStatuses: [
        OrderStatusEnum.CANCELLED_BY_PERFORMER,
        OrderStatusEnum.CANCELLED_NOT_PAID,
        OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE,
      ],
    },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    }
  );
  return (
    <div className="w-full h-auto">
      {data && data.length > 0 && (
        <div className="text-sm w-full mb-6 text-slate-500/80">
          {t("quantity")}: {data.length}
        </div>
      )}
      {/* {data && data.length > 0 && !wait && <BasketMenu />} */}
      {data && data.length > 0 && !wait && (
        <div className="animate-fadein w-full">
          <OrdersGrid>
            {data.map((item, index) => (
              <BasketCard key={`basket-item-${index}`} basketItem={item} />
            ))}
          </OrdersGrid>
        </div>
      )}
      {data && data.length < 1 && !wait && (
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

export default CancelledOrders;
