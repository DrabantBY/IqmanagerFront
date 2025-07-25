import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

import {
  ExtraType,
  ExtraTypesEnum,
} from '../../../../store/Posts/postByIdSlice';
import { setSelectedEventExtraById } from '../../../../store/SelectedEvent/selectedEventSlice';
import { AppState, useAppDispatch } from '../../../../store/store';
import { CurrencyEnum } from '../../../../utils/currency/getCurrencyIcon';
import ExtraCard from '../Components/ExtraCard';

interface Props {
  extra: ExtraType;
  mode?: 'MODAL' | 'NORMAL';
  postCurrency: CurrencyEnum;
}

const ExtrasContainer = ({ extra, postCurrency }: Props) => {
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const dispatch = useAppDispatch();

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
        ({ type }) => type === ExtraTypesEnum.SELECT_SINGLE,
      ).length > 0;

    try {
      if (!tariffSelected || selectedEvent.extras.length === 0) {
        checkTariff();
      }
    } catch (error) {
      console.log(error);
    }
  }, [checkTariff, selectedEvent.extras, selectedEvent.id]);

  // sort extras in ascending order
  const extrasSortedPriceAscending = extra.ratesAndServices
    .slice()
    .sort((a, b) => a.price - b.price);

  return (
    <div className="flex flex-col gap-y-6">
      <div className="relative flex flex-col items-center gap-y-2">
        <div className="flex gap-x-2 items-center">
          <h2 className="boldText textGradient text-center">{extra.title}</h2>
        </div>
        <span className="smallText">
          {extra.type === ExtraTypesEnum.SELECT_SINGLE
            ? 'Выберите только один вариант'
            : 'Выберите несколько'}
        </span>
      </div>

      <div className="w-full flex flex-col gap-y-2">
        {extrasSortedPriceAscending.map((item, index) => {
          return (
            <ExtraCard
              postCurrency={postCurrency}
              key={`extra-${item}-${index}`}
              item={item}
              mode={extra.type}
              extra={extra}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ExtrasContainer;
