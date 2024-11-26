// TRANSLATION DONE
import { DocumentTextIcon, PlusIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import { useRouter } from 'next/router';
import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslate } from '../../../../hooks/useTranslate';
import {
  ExtraType,
  ExtraTypesEnum,
  ImageType,
  RatesAndServicesType,
} from '../../../../store/Posts/postByIdSlice';
import '../../../../store/SelectedEvent/selectedEventSlice';
import { setSelectedEventExtraById } from '../../../../store/SelectedEvent/selectedEventSlice';
import { AppState } from '../../../../store/store';
import { CurrencyEnum } from '../../../../utils/currency/getCurrencyIcon';
import { formatPrice } from '../../../../utils/strings/formatPrice';
import { ImagesModal } from '../../../ImagesModal/ImagesModal';
import { LocalesEnum } from '../../../Modal/LanguageAndLocation/LanguageSelection';
interface Props {
  item: RatesAndServicesType;
  mode: ExtraTypesEnum;
  extra: ExtraType;
  postCurrency: CurrencyEnum;
  showTranslation: boolean;
}
const ExtraCard = ({
  item,
  extra,
  mode,
  postCurrency,
  showTranslation,
}: Props) => {
  const dispatch = useDispatch();
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const locale = useRouter().locale;
  const extraSelected = () => {
    const selectedExtraIds = [];
    selectedEvent.extras.forEach((largeExtra) => {
      largeExtra.ratesAndServices?.forEach((extra) => {
        selectedExtraIds.push(extra?.id);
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
            extra.id,
          ),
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
            extra.id,
          ),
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
          extra.id,
        ),
      );
    }
  };

  const router = useRouter();
  const { value, toggleTranslate } = useTranslate(
    item.name,
    null,
    router.locale,
  );
  useEffect(() => {
    toggleTranslate(showTranslation ? true : false);
  }, [showTranslation, toggleTranslate]);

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
        className="group bg-white cursor-pointer px-6 py-4 transition-all rounded-iqL flex justify-between items-center"
      >
        <h4 className="text">{value}</h4>

        <div className="flex gap-x-2 items-center">
          <div className="boldText">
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
                className="border-indigo-900/20 hover:bg-slate-100 h-8 w-8 border-2 rounded-full  flex shrink-0 items-center justify-center overflow-hidden"
              >
                <DocumentTextIcon className=" h-5 w-5 outline-white" />
              </div>
            )}
            <div
              className={clsx(
                {
                  'bg-iqGradient': extraSelected(),
                  'bg-iqBg': !extraSelected(),
                },
                'h-9 w-9 flex shrink-0 items-center justify-center rounded-full overflow-hidden group-hover:bg-iqGradientColor transition-colors duration-200',
              )}
            >
              {extraSelected() && (
                <PlusIcon className="animate-popup h-5 w-5 text-white outline-white" />
              )}
              {!extraSelected() && (
                <PlusIcon className="h-5 w-5 text-slate-300 opacity-0 group-hover:text-slate-500/80/70 group-hover:opacity-100 outline-white transition-opacity" />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(ExtraCard);
