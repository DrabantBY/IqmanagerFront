import { FormikValues } from 'formik';
import { CalendarStatusEnum } from '../../../../../../Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm';
import { NewEventData } from '../types/calendarEventTypes';
import { setHours } from './setHoursToDate';

export const getSubmitData = async (
  values: FormikValues,
): Promise<NewEventData[] | void> => {
  const { timeStart, timeEnd, selectedDates, priceUp, priceDown, button } =
    values;

  if (selectedDates.length === 0) return;

  const newEventData: NewEventData[] = [];
  let status: CalendarStatusEnum;
  let changePrice = 0;

  const generateDateRanges = (startTime: string, endTime: string) => {
    const beginDates = selectedDates.map((item) =>
      setHours(item, startTime, endTime, 'begin'),
    );
    const endDates = selectedDates.map((item) =>
      setHours(item, startTime, endTime, 'end'),
    );
    return { beginDates, endDates };
  };

  if (button === 'weekend') {
    status = CalendarStatusEnum.DAY_OFF;
    const isFullDay = timeStart === '00:00' && timeEnd === '00:00';

    const beginDates = isFullDay
      ? selectedDates.map((item) => new Date(item).toISOString())
      : selectedDates.map((item) =>
          setHours(item, timeStart, timeEnd, 'begin'),
        );

    const endDates = isFullDay
      ? selectedDates.map((item) => new Date(item).toISOString())
      : selectedDates.map((item) => setHours(item, timeStart, timeEnd, 'end'));

    beginDates.forEach((item, index) => {
      newEventData.push({
        beginDate: item,
        endDate: endDates[index],
        status,
        changePrice,
      });
    });

    return newEventData;
  }

  if (button === 'price') {
    const isPriceUp = Number(priceUp) > 0;
    const isPriceDown = Number(priceDown) > 0;

    if (isPriceUp && isPriceDown) return;
    if (!isPriceUp && !isPriceDown) return;

    let endTime = timeEnd;
    if (timeStart === '00:00' && timeEnd === '00:00') {
      endTime = '23:45';
    }

    if (isPriceUp) {
      status = CalendarStatusEnum.PRICE_UP;
      changePrice = Number(priceUp);
    } else {
      status = CalendarStatusEnum.PRICE_DOWN;
      changePrice = Number(priceDown);
    }

    const { beginDates, endDates } = generateDateRanges(timeStart, endTime);

    beginDates.forEach((item, index) => {
      newEventData.push({
        beginDate: item,
        endDate: endDates[index],
        status,
        changePrice,
      });
    });

    return newEventData;
  }
};
