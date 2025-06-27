// TRANSLATION DONE
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { toggleModalOn } from '../../../../../store/Modal/modalSlice';
import {
  ExtraTypesEnum,
  IndividualPost,
  PaymentTypes,
} from '../../../../../store/Posts/postByIdSlice';
import {
  selectedEventSlice,
  setSelectedEventId,
} from '../../../../../store/SelectedEvent/selectedEventSlice';
import { AppState, useAppDispatch } from '../../../../../store/store';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { mapPaymentType } from '../../../../NewPostForm/api/newPostFormApi';
import Button from '../../../../UI/Buttons/Button';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';
import ClientOrderModal from 'components/Modal/OrderModal/ClientOrderModal';
import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';
import AdminOrderModal from 'components/Modal/OrderModal/AdminOrderModal';

interface Props {
  post: IndividualPost;
}

const AddToBasketContainer = ({ post }: Props) => {
  const { t } = useTranslation('singlepost');
  const locale = useRouter().locale;
  const dispatch = useAppDispatch();

  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const role = useSelector((state: AppState) => state.header.data.role);

  useEffect(() => {
    if (post.id !== selectedEvent.id) {
      dispatch(selectedEventSlice.actions.reset());
    }
    dispatch(setSelectedEventId(post.id));
  }, [selectedEvent, dispatch, post.id]);

  // const handleToggleOrderModal = () => {
  //   if (post.id !== selectedEvent.id) {
  //     dispatch(selectedEventSlice.actions.reset());
  //   }
  //   dispatch(setSelectedEventId(post.id));
  //   dispatch(toggleModalOn('ORDER'));
  // };
  // const { handleLikeClick } = useLikeButton();

  const handleShowPhoneNumber = () => {
    dispatch(toggleModalOn('GET_PERFORMER_PHONE'));
  };

  const services = useMemo(() => {
    return selectedEvent.extras.filter(
      (item) => item.type === ExtraTypesEnum.SELECT_MULTIPLE,
    );
  }, [selectedEvent.extras]);

  const returnBasePriceString = () => {
    let basePrice = post.price;
    if (
      selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_SINGLE,
      ).length > 0
    ) {
      const selectedTariffPrice = selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_SINGLE,
      )[0].ratesAndServices[0]?.price;

      basePrice = selectedTariffPrice;
      return `${formatPrice(
        basePrice,
        // selectedTariffPrice,
        post.currency,
        locale as LocalesEnum,
      )}${
        post.paymentType === PaymentTypes.HOURS ||
        post.paymentType === PaymentTypes.HOURS_AND_FIX
          ? `/${t('hour')}`
          : ''
      } `;
    }
    if (post.paymentType === PaymentTypes.FIX) {
      return `${formatPrice(
        basePrice,
        // post.price,
        post.currency,
        locale as LocalesEnum,
      )}`;
    }
    if (post.paymentType === PaymentTypes.HOURS_AND_FIX) {
      return `${formatPrice(
        basePrice,
        // post.price,
        post.currency,
        locale as LocalesEnum,
      )}/${t('hour')}`;
    }
    if (post.paymentType === PaymentTypes.PEOPLE) {
      return `${formatPrice(
        basePrice,
        // post.price,
        post.currency,
        locale as LocalesEnum,
      )} ${t('per-person')}`;
    }
    if (post.paymentType === PaymentTypes.HOURS) {
      return `${formatPrice(
        basePrice,
        // post.price,
        post.currency,
        locale as LocalesEnum,
      )}/${t('hour')}`;
    }
  };

  const extrasPrices = () => {
    let extrasPrice = 0;
    if (
      selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_MULTIPLE,
      ).length > 0
    ) {
      selectedEvent.extras
        .filter((item) => item.type === ExtraTypesEnum.SELECT_MULTIPLE)
        .forEach((largeExtra) => {
          largeExtra.ratesAndServices.forEach(
            (extra) => (extrasPrice += extra.price),
          );
        });
    }
    return formatPrice(extrasPrice, post.currency, locale as LocalesEnum);
  };

  const tarifName = (() => {
    const selectedTarif = selectedEvent.extras.filter(
      (item) => item.type === ExtraTypesEnum.SELECT_SINGLE,
    );
    if (selectedTarif.length > 0) {
      if (
        selectedTarif[0].ratesAndServices &&
        selectedTarif[0].ratesAndServices.length === 1
      )
        return selectedTarif[0].ratesAndServices[0]?.name;
    }
    return '';
  })();
  const extraNames = (() => {
    const list: string[] = [];
    const selectedExtras = selectedEvent.extras.filter(
      (item) => item.type === ExtraTypesEnum.SELECT_MULTIPLE,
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
    if (tarifName?.length > 0) {
      data.push({
        title: t('rate'),
        values: [tarifName],
      });
    }
    if (extraNames.length > 0) {
      data.push({
        title: t('services'),
        values: extraNames,
      });
    }

    return data;
  };

  return (
    <div id="ADD_TO_BASKET" className="flex flex-col gap-y-6">
      <div className="flex flex-col shrink-0 gap-y-1">
        <div className="text-lg font-medium text-iqPurple">{t('price')}</div>
        <div className="text-lg font-medium bg-clip-text text-transparent bg-iqGradient">
          <span>Базовая стоимость:</span>{' '}
          <span className="text">{returnBasePriceString()}</span>
        </div>
        <div className="text-lg font-medium bg-clip-text text-transparent bg-iqGradient">
          <span>Тип оплаты:</span>{' '}
          <span className="text">{mapPaymentType[post.paymentType]}</span>
        </div>

        {services.length > 0 && (
          <div className="text-lg font-medium bg-clip-text text-transparent bg-iqGradient">
            <span>Стоимость услуг:</span>{' '}
            <span className="text">{extrasPrices()}</span>
          </div>
        )}
      </div>
      {getRatesTableData().length > 0 && (
        <FancyTable
          disableBorderlines={true}
          compact={true}
          disablePaddingX={true}
          data={getRatesTableData()}
          noBold
        />
      )}
      {/* SEPARATION */}
      <div className="w-full border-b border-slate-200" />
      {/* SEPARATION */}
      {role === 'ROLE_USER' && (
        <>
          <ClientOrderModal />
          <div className="w-full flex justify-center">
            <Button
              onClick={handleShowPhoneNumber}
              style="TRANSPARENT"
              title={t('get-performer-phone')}
              overwriteBtnStyle="w-fit"
            />
          </div>
        </>
      )}
      {isAdminForBasketRole(role) && (
        <>
          <AdminOrderModal />
        </>
      )}
    </div>
  );
};

export default AddToBasketContainer;
