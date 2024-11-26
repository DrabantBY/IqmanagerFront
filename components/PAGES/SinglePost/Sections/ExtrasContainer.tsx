// TRANSLATION DONE

import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useTranslatedValue from "../../../../hooks/useTranslatedValue";
import {
  ExtraType,
  ExtraTypesEnum,
} from "../../../../store/Posts/postByIdSlice";
import { setSelectedEventExtraById } from "../../../../store/SelectedEvent/selectedEventSlice";
import { AppState } from "../../../../store/store";
import { CurrencyEnum } from "../../../../utils/currency/getCurrencyIcon";
import { LocalesEnum } from "../../../Modal/LanguageAndLocation/LanguageSelection";
import ExtraCard from "../Components/ExtraCard";

interface Props {
  extra: ExtraType;
  mode: "MODAL" | "NORMAL";
  postCurrency: CurrencyEnum;
}

const ExtrasContainer = ({ extra, mode, postCurrency }: Props) => {
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const dispatch = useDispatch();

  const checkTariff = useCallback(() => {
    if (extra.type === ExtraTypesEnum.SELECT_SINGLE) {
      const cheapestExtra = extra.ratesAndServices
        .slice()
        .sort((a, b) => a.price - b.price)[0];

      dispatch(
        setSelectedEventExtraById(
          {
            id: extra.id,
            title: extra.title,
            type: extra.type,
            ratesAndServices: [cheapestExtra],
          },
          extra.id
        )
      );
    }
  }, [dispatch, extra.id, extra.ratesAndServices, extra.title, extra.type]);
  useEffect(() => {
    const tariffSelected =
      selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_SINGLE
      ).length > 0
        ? true
        : false;
    try {
      if (!tariffSelected || selectedEvent.extras.length === 0) {
        checkTariff();
      }
    } catch (error) {
      console.log(error);
    }
  }, [checkTariff, selectedEvent.extras, selectedEvent.id]);

  const { t } = useTranslation("common");

  // sort extras in ascending order
  const extrasSortedPriceAscending = extra.ratesAndServices
    .slice()
    .sort((a, b) => a.price - b.price);

  const router = useRouter();

  // TRANSLATION
  const mapExtras = () => {
    const extraTranslationObject = {
      [extra.title]: extra.title,
    };
    extra.ratesAndServices.forEach((item) => {
      extraTranslationObject[item.name] = item.name;
    });
    return [extraTranslationObject];
  };
  const { TranslationButton, valuesMap } = useTranslatedValue(
    mapExtras(),
    router.locale as LocalesEnum,
    t("translate-verb")
  );

  return (
    <>
      <div className="relative mt-8 mb-4 w-fit flex flex-col items-baseline">
        <div className="h-fit flex items-baseline mb-2">
          <h2 className="text-2xl text-left mb-0 font-medium mr-4 w-full">
            {valuesMap[extra.title]}
          </h2>
          {TranslationButton}
        </div>
        <span className="text-sm text-slate-500/80">
          {extra.type === ExtraTypesEnum.SELECT_SINGLE
            ? t("one-option-to-select")
            : t("many-services-to-select")}
        </span>
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          mode === "MODAL" ? "" : "lg:grid-cols-3"
        } w-full h-auto gap-y-4 sm:gap-y-6 gap-x-3 sm:gap-x-6`}
      >
        {extrasSortedPriceAscending.map((item, index) => {
          return (
            <ExtraCard
              postCurrency={postCurrency}
              key={`extra-${item}-${index}`}
              item={item}
              mode={extra.type}
              extra={extra}
              translationSpan={valuesMap[item.name]}
            />
          );
        })}
      </div>
    </>
  );
};

export default ExtrasContainer;
