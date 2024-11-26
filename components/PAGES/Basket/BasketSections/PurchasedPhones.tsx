import { SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import React from "react";
import { useWait } from "../../../../hooks/useWait";
import { useGetPurchasedPhonesQuery } from "../../../../store/api/iqmApi";
import ErrorContainer from "../../../UI/Errors/ErrorContainer";
import LoaderAbsolute from "../../../UI/Loaders/LoaderAbsolute";
import OrdersGrid from "../OrdersGrid";
import PhoneCard from "../PhoneCard/PhoneCard";

const PurchasedPhones = () => {
  const { t } = useTranslation("basket");

  const { wait } = useWait();

  const { data, isLoading, error } = useGetPurchasedPhonesQuery(null, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });

  return (
    <div className="w-full h-auto">
      {data && data.length > 0 && (
        <div className="flex w-fit items-baseline space-x-6">
          <div className="text-sm w-full mb-6 text-slate-500/80">
            {t("quantity")}: {data.length}
          </div>
        </div>
      )}
      {data && data.length > 0 && !wait && (
        <div className="animate-fadein w-full ">
          <OrdersGrid>
            {data.map((item, index) => {
              return <PhoneCard key={`purchased-phone-${index}`} item={item} />;
            })}
          </OrdersGrid>
        </div>
      )}
      {data && data.length < 1 && !wait && (
        <ErrorContainer title={t("nothing-here")} icon={<SearchIcon />} />
      )}
      {error && !wait && (
        <ErrorContainer title={t("load-err")} icon={<SearchIcon />} />
      )}
      {(isLoading || wait) && (
        <div className="relative w-full h-full min-h-[500px]">
          <LoaderAbsolute size="lg" borderColor="border-slate-300/80" />
        </div>
      )}
    </div>
  );
};

export default PurchasedPhones;
