import { CheckCircleIcon, CheckIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { toggleModalOff } from "../../../../store/Modal/modalSlice";
import ModalWrapper from "../../Components/ModalWrapper";

const OrderSuccess = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const handleGoToBasket = () => {
    dispatch(toggleModalOff());
    router.push("/basket");
  };
  const handleCloseModal = () => {
    dispatch(toggleModalOff());
  };
  const { t } = useTranslation("modals");
  return (
    <ModalWrapper>
      <div className="relative flex flex-col items-center justify-center h-full w-full min-h-[500px]">
        <div className="h-24 w-24 rounded-full bg-green-400 sm:h-36 sm:w-36 flex items-center justify-center">
          <CheckIcon className="h-16 w-16 sm:h-20 sm:w-20 text-white" />
        </div>
        <div className="mt-12 w-full">
          <div className="text-base mt-6 mb-16">{t("order-success")}</div>
          <div className="flex w-full justify-center space-x-4 mt-6">
            <button onClick={handleGoToBasket} className="btn-primary">
              {t("see-orders")}
            </button>
            <button onClick={handleCloseModal} className="btn-secondary">
              {t("stay")}
            </button>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default OrderSuccess;
