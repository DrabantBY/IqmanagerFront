import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import React from "react";
import { formatPrice } from "../../../../utils/strings/formatPrice";
import {
  IBasketItem,
  OrderStatusEnum,
} from "../../../PAGES/Basket/BasketPageContainer";
import FancyBtn from "../../../UI/Buttons/FancyBtn";
import { LocalesEnum } from "../../LanguageAndLocation/LanguageSelection";

const PaymentContainer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const locale = useRouter().locale;
  const { t } = useTranslation("modals");
  return (
    <div className="w-full h-auto py-8 my-4 border-t">
      <div className="w-fit min-w-[280px] mx-auto">
        <FancyBtn title={t("pay")} />
      </div>
      {/* todo */}
      {basketItem.prepayment > 0 &&
        basketItem.status === OrderStatusEnum.WAITING_PAYMENT && (
          <button className="btn-transparent my-2">{`Внести аванс (${formatPrice(
            (basketItem.leftToPay / 100) * basketItem.prepayment,
            basketItem.currency,
            locale as LocalesEnum
          )})`}</button>
        )}
    </div>
  );
};

export default PaymentContainer;
