// TRANSLATION DONE
import { CheckIcon, DocumentTextIcon } from "@heroicons/react/outline";
import { useRouter } from "next/router";
import { memo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ExtraType,
  ExtraTypesEnum,
  ImageType,
  RatesAndServicesType,
} from "../../../../store/Posts/postByIdSlice";
import "../../../../store/SelectedEvent/selectedEventSlice";
import { setSelectedEventExtraById } from "../../../../store/SelectedEvent/selectedEventSlice";
import { AppState } from "../../../../store/store";
import { CurrencyEnum } from "../../../../utils/currency/getCurrencyIcon";
import { formatPrice } from "../../../../utils/strings/formatPrice";
import { ImagesModal } from "../../../ImagesModal/ImagesModal";
import { LocalesEnum } from "../../../Modal/LanguageAndLocation/LanguageSelection";
interface Props {
  item: RatesAndServicesType;
  mode: ExtraTypesEnum;
  extra: ExtraType;
  postCurrency: CurrencyEnum;
  translationSpan: JSX.Element;
}
const ExtraCard = ({
  item,
  extra,
  mode,
  postCurrency,
  translationSpan,
}: Props) => {
  const dispatch = useDispatch();
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const locale = useRouter().locale;
  const extraSelected = () => {
    const selectedExtraIds = [];
    selectedEvent.extras.forEach((largeExtra) => {
      largeExtra.ratesAndServices.forEach((extra) => {
        selectedExtraIds.push(extra.id);
      });
    });
    if (selectedExtraIds.includes(item.id)) {
      return true;
    }
    return false;
  };

  const [showImagesModal, setShowImagesModal] = useState(false);
  const [images, setImages] = useState<ImageType[]>([{ id: null, path: null }]);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleSelect = () => {
    if (mode === ExtraTypesEnum.SELECT_MULTIPLE) {
      if (!extraSelected()) {
        const newRatesAndServices = () => {
          if (
            selectedEvent.extras.filter((item) => item.id === extra.id)
              .length === 0
          ) {
            return [];
          }
          return selectedEvent.extras.find((item) => item.id === extra.id)
            .ratesAndServices;
        };
        dispatch(
          setSelectedEventExtraById(
            {
              id: extra.id,
              title: extra.title,
              type: extra.type,
              ratesAndServices: [
                ...newRatesAndServices(),
                {
                  id: item.id,
                  image: item.image,
                  name: item.name,
                  price: item.price,
                },
              ],
            },
            extra.id
          )
        );
      } else {
        dispatch(
          setSelectedEventExtraById(
            {
              id: extra.id,
              title: extra.title,
              type: extra.type,
              ratesAndServices: selectedEvent.extras
                .find((item) => item.id === extra.id)
                .ratesAndServices.filter((extra) => extra.id !== item.id),
            },
            extra.id
          )
        );
      }
    } else {
      dispatch(
        setSelectedEventExtraById(
          {
            id: extra.id,
            title: extra.title,
            type: extra.type,
            ratesAndServices: [
              {
                id: item.id,
                image: item.image,
                name: item.name,
                price: item.price,
              },
            ],
          },
          extra.id
        )
      );
    }
  };

  return (
    <>
      <ImagesModal
        showImagesModal={showImagesModal}
        setShowImagesModal={setShowImagesModal}
        images={images}
        selectedImage={selectedImage}
      />
      <div
        onClick={handleSelect}
        className={`w-auto group overflow-hidden min-w-[120px] h-auto ring-2 cursor-pointer px-6 py-6 transition-all rounded-xl shadow-md hover:shadow-lg  ${
          mode === ExtraTypesEnum.SELECT_MULTIPLE || extraSelected()
            ? ` pointer-events-auto opacity-100 ${
                extraSelected()
                  ? "bg-white text-indigo-700 ring-indigo-600 shadow-indigo-200"
                  : "bg-white ring-transparent"
              }`
            : "bg-slate-100/60 ring-transparent text-slate-500 "
        } flex flex-col justify-between items-center `}
      >
        <h4 className="text-base mb-3 w-full text-left text-current font-medium ">
          {translationSpan}
        </h4>
        <div className="flex w-full justify-between items-center">
          <div className="text-center md:text-left">
            {formatPrice(item.price, postCurrency, locale as LocalesEnum)}
          </div>
          <div className="flex w-auto space-x-4 justify-between">
            {item.image && item.image.length > 0 && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setImages([{ id: 0, path: item.image }]);
                  setSelectedImage(0);
                  setShowImagesModal(true);
                }}
                className={`  border-indigo-900/20 hover:bg-slate-100
                 h-8 w-8 border-2 rounded-full  flex shrink-0 items-center justify-center overflow-hidden`}
              >
                <DocumentTextIcon className=" h-5 w-5 outline-white" />
              </div>
            )}
            <div
              className={`h-8 w-8  flex shrink-0 items-center justify-center   ${
                extraSelected()
                  ? "bg-indigo-500"
                  : "border-2 border-indigo-900/20"
              } rounded-full overflow-hidden`}
            >
              {extraSelected() && (
                <CheckIcon className="animate-popup h-5 w-5 text-white outline-white" />
              )}
              {!extraSelected() && (
                <CheckIcon className="h-5 w-5 text-slate-200 group-hover:text-slate-500/80/70 outline-white" />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(ExtraCard);
