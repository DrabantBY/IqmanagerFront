import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { setSelectedEventExtraById } from '../../../../store/SelectedEvent/selectedEventSlice';
import { AppState, useAppDispatch } from '../../../../store/store';
import ExtraCard from '../Components/ExtraCard';
import type { PostType } from '@common/types';
import { EXTRA_TYPE_ENUM } from '@common/enums';

interface Props {
  extra: PostType.Extra;
  mode?: 'MODAL' | 'NORMAL';
  postCurrency: string;
}

const ExtrasContainer = ({ extra, postCurrency }: Props) => {
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const dispatch = useAppDispatch();

  const checkTariff = useCallback(() => {
    if (extra.type === EXTRA_TYPE_ENUM.SINGLE) {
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
      selectedEvent.extras.filter(({ type }) => type === EXTRA_TYPE_ENUM.SINGLE)
        .length > 0;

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
          {extra.type === EXTRA_TYPE_ENUM.SINGLE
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
