import { FormikValues } from "formik";
import { CalendarStatusEnum } from "../../../../../../Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm";
import { NewEventData } from "../types/calendarEventTypes";
import { setHours } from "./setHoursToDate";

export const getSubmitData = async (values: FormikValues) => {
  const { timeStart, timeEnd, selectedDates, priceUp, priceDown, button } = values;

  const newEventData: NewEventData[] = [];

  let status: CalendarStatusEnum;
  let changePrice: number = 0;
  let beginDates: string[];
  let endDates: string[];

  if (selectedDates.length === 0) {
    return;
  }
  if (button === 'weekend') {
    if (timeStart === '00:00' && timeEnd === '00:00') {
      status = CalendarStatusEnum.DAY_OFF;
      beginDates = selectedDates?.map((item) => {
        return new Date(item).toISOString();
      });
      endDates = selectedDates?.map((item) => {
        return new Date(item).toISOString();
      });
    } else {
      status = CalendarStatusEnum.DAY_OFF;

      beginDates = selectedDates?.map((item) => {
        return setHours(item, timeStart, timeEnd, 'begin');
      });

      endDates = selectedDates?.map((item) => {
        return setHours(item, timeStart, timeEnd, 'end');
      });
    }
  }

  if (button === 'price') {
    if (Number(priceUp) > 0 && Number(priceDown) === 0) {
      status = CalendarStatusEnum.PRICE_UP;
      changePrice = Number(priceUp);

      let endTime = timeEnd;
      if (timeStart === '00:00' && timeEnd === '00:00') {
        endTime = '23:45';
      }
      beginDates = selectedDates?.map((item) => {
        return setHours(item, timeStart, endTime, 'begin');
      });
      endDates = selectedDates?.map((item) => {
        return setHours(item, timeStart, endTime, 'end');
      });
    }
    if (Number(priceUp) === 0 && Number(priceDown) > 0) {
      status = CalendarStatusEnum.PRICE_DOWN;
      changePrice = Number(priceDown);

      let endTime: string = timeEnd;
      if (timeStart === '00:00' && timeEnd === '00:00') {
        endTime = '23:45';
      }

      beginDates = selectedDates?.map((item) => {
        return setHours(item, timeStart, endTime, 'begin');
      });

      endDates = selectedDates?.map((item) => {
        return setHours(item, timeStart, endTime, 'end');
      });
    }
    if (Number(priceUp) <= 0 && Number(priceDown) <= 0) {
      return;
    }
    if (Number(priceUp) > 0 && Number(priceDown) > 0) {
      return;
    }
  }
  beginDates.forEach((item, index) => {
    newEventData.push({
      beginDate: item,
      endDate: endDates[index],
      status,
      changePrice,
    });
  });
  return newEventData;
};
