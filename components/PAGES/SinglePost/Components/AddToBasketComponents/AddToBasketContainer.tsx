// TRANSLATION DONE

import { HeartIcon } from "@heroicons/react/outline";
import { ShoppingCartIcon } from "@heroicons/react/solid";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useLikeButton } from "../../../../../hooks/userActions/useLikeButton";
import { toggleModalOn } from "../../../../../store/Modal/modalSlice";
import {
  ExtraTypesEnum,
  IndividualPost,
  PaymentTypes,
} from "../../../../../store/Posts/postByIdSlice";
import {
  selectedEventSlice,
  setSelectedEventId,
} from "../../../../../store/SelectedEvent/selectedEventSlice";
import { AppState } from "../../../../../store/store";
import { formatPrice } from "../../../../../utils/strings/formatPrice";
import { LocalesEnum } from "../../../../Modal/LanguageAndLocation/LanguageSelection";
import FancyBtn from "../../../../UI/Buttons/FancyBtn";
import FancyTable, { ITableEntry } from "../../../../UI/FancyTable/FancyTable";

interface Props {
  post: IndividualPost;
}

const AddToBasketContainer = ({ post }: Props) => {
  const { t } = useTranslation("singlepost");
  const locale = useRouter().locale;
  const dispatch = useDispatch();
  const header = useSelector((state: AppState) => state.header);
  const isLoggedIn = header.isLoggedIn;
  const postInFavorites = header.data.favoritesIds.includes(post.id);
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const handleToggleOrderModal = () => {
    if (post.id !== selectedEvent.id) {
      dispatch(selectedEventSlice.actions.reset());
    }
    dispatch(setSelectedEventId(post.id));
    dispatch(toggleModalOn("ORDER"));
  };
  const { handleLikeClick } = useLikeButton();

  const handleShowPhoneNumber = () => {
    dispatch(toggleModalOn("GET_PERFORMER_PHONE"));
  };

  const returnPriceString = () => {
    if (
      selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_SINGLE
      ).length > 0
    ) {
      const selectedTariffPrice = selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_SINGLE
      )[0].ratesAndServices[0].price;

      return `${formatPrice(
        selectedTariffPrice,
        post.currency,
        locale as LocalesEnum
      )}${
        post.paymentType === PaymentTypes.HOURS ||
        post.paymentType === PaymentTypes.HOURS_AND_FIX
          ? `/${t("hour")}`
          : ""
      } `;
    }
    if (post.paymentType === PaymentTypes.FIX) {
      return `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`;
    }
    if (post.paymentType === PaymentTypes.HOURS_AND_FIX) {
      return `${formatPrice(
        post.price,
        post.currency,
        locale as LocalesEnum
      )}/${t("hour")}`;
    }
    if (post.paymentType === PaymentTypes.PEOPLE) {
      return `${formatPrice(
        post.price,
        post.currency,
        locale as LocalesEnum
      )} ${t("per-person")}`;
    }
    if (post.paymentType === PaymentTypes.HOURS) {
      return `${formatPrice(
        post.price,
        post.currency,
        locale as LocalesEnum
      )}/${t("hour")}`;
    }
  };

  const tarifName = (() => {
    const selectedTarif = selectedEvent.extras.filter(
      (item) => item.type === ExtraTypesEnum.SELECT_SINGLE
    );
    if (selectedTarif.length > 0) {
      if (
        selectedTarif[0].ratesAndServices &&
        selectedTarif[0].ratesAndServices.length === 1
      )
        return selectedTarif[0].ratesAndServices[0].name;
    }
    return "";
  })();
  const extraNames = (() => {
    const list: string[] = [];
    const selectedExtras = selectedEvent.extras.filter(
      (item) => item.type === ExtraTypesEnum.SELECT_MULTIPLE
    );
    if (selectedExtras.length > 0) {
      selectedExtras.forEach((item) => {
        item.ratesAndServices.forEach((extra) => {
          list.push(extra.name);
        });
      });
      return list;
    }
    return [];
  })();
  const getRatesTableData = () => {
    const data: ITableEntry[] = [];
    if (tarifName.length > 0) {
      data.push({
        title: t("rate"),
        values: [tarifName],
      });
    }
    if (extraNames.length > 0) {
      data.push({
        title: t("services"),
        values: extraNames,
      });
    }
    return data;
  };

  return (
    <div className="flex flex-col  p-6 lg:px-8 bg-white">
      <div className="flex flex-col shrink-0">
        <div className="w-full">
          <div className="text-base text-slate-500/80">{t("price")}</div>
          <div className="text-base font-medium text-blue-500">
            {returnPriceString()}
          </div>
        </div>
      </div>
      {getRatesTableData().length > 0 && (
        <FancyTable
          disableBorderlines={true}
          compact={true}
          disablePaddingX={true}
          data={getRatesTableData()}
        />
      )}
      {/* SEPARATION */}
      <div className="w-full border-b border-slate-200 my-3" />
      {/* SEPARATION */}

      <div className={`flex w-full  justify-center items-center`}>
        <FancyBtn title={t("order-verb")} onClick={handleToggleOrderModal}>
          <ShoppingCartIcon className="h-5 w-5 mr-2 text-white" />
        </FancyBtn>
        <button className="ml-4">
          <HeartIcon
            className={`h-7 w-7 ${
              postInFavorites
                ? "fill-rose-500/80 text-rose-500/80"
                : "hover:text-rose-400 text-slate-500/80"
            }
          `}
            onClick={() => handleLikeClick(post.id)}
          />
        </button>
      </div>
      <div className="mt-2 w-full flex justify-center">
        <button
          onClick={handleShowPhoneNumber}
          className="btn-transparent w-fit"
        >
          {t("get-performer-phone")}
        </button>
      </div>
    </div>
  );
};

export default AddToBasketContainer;
