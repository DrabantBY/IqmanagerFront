// TRANSLATION DONE

// import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslate } from '../../../../hooks/useTranslate';
import {
  ExtraType,
  ExtraTypesEnum,
} from '../../../../store/Posts/postByIdSlice';
import { setSelectedEventExtraById } from '../../../../store/SelectedEvent/selectedEventSlice';
import { AppState } from '../../../../store/store';
import { CurrencyEnum } from '../../../../utils/currency/getCurrencyIcon';
import ExtraCard from '../Components/ExtraCard';

interface Props {
  extra: ExtraType;
  mode?: 'MODAL' | 'NORMAL';
  postCurrency: CurrencyEnum;
}

const ExtrasContainer = ({ extra, postCurrency }: Props) => {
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
          extra.id,
        ),
      );
    }
  }, [dispatch, extra.id, extra.ratesAndServices, extra.title, extra.type]);

  useEffect(() => {
    const tariffSelected =
      selectedEvent.extras.filter(
        (item) => item.type === ExtraTypesEnum.SELECT_SINGLE,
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

  const { t } = useTranslation('common');

  // sort extras in ascending order
  const extrasSortedPriceAscending = extra.ratesAndServices
    .slice()
    .sort((a, b) => a.price - b.price);

  const router = useRouter();

  // TRANSLATION
  const {
    value: titleValue,
    DefaultButton,
    isTranslatedValue,
    toggleTranslate,
    isLoading,
    shouldTranslate,
  } = useTranslate(extra.title, null, router.locale);

  return (
    <div className='flex flex-col gap-y-6'>
      <div className="relative flex flex-col items-center gap-y-2">
        <div className="flex gap-x-2 items-center">
          <h2 className="boldText textGradient text-center">
            {titleValue}
          </h2>
          <DefaultButton
            loading={isLoading}
            onClick={() => toggleTranslate((val) => !val)}
            shouldTranslate={shouldTranslate}
          />
        </div>
        <span className="smallText">
          {extra.type === ExtraTypesEnum.SELECT_SINGLE
            ? t('one-option-to-select')
            : t('many-services-to-select')}
        </span>
      </div>

      <div
        className='w-full flex flex-col gap-y-2'
        >
        {extrasSortedPriceAscending.map((item, index) => {
          return (
            <ExtraCard
              postCurrency={postCurrency}
              key={`extra-${item}-${index}`}
              item={item}
              mode={extra.type}
              extra={extra}
              showTranslation={isTranslatedValue}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ExtrasContainer;
