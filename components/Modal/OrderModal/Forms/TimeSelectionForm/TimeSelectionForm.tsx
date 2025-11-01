import ArrowLeftIcon from 'public/assets/svg/arrow-prev.svg';
import ArrowRightIcon from 'public/assets/svg/arrow-next.svg';

import clsx from 'clsx';
import { useField, useFormikContext } from 'formik';

import { useRouter } from 'next/router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  useGetBasketQuery,
  useGetCalendarDataByIdQuery,
  useGetPostByIdQuery,
} from '../../../../../store/api/iqmApi';
import { AppState } from '../../../../../store/store';
import { toTitleCase } from '../../../../../utils/strings/toTitleCase';
import { OrderStatusEnum } from '../../../../PAGES/Basket/BasketPageContainer';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import FancyTable from '../../../../UI/FancyTable/FancyTable';
import { LoaderSmall } from '../../../../UI/Loaders/LoaderSmall';
import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';
import { HourMinuteButton } from './components/HourMinuteButton';
import { getDayInfo } from '../../util/helpers';
import { ArrowRight } from '@mui/icons-material';

const TimeSelectionForm = () => {
  const [date, , dateHelpers] = useField('date');
  const stepMinutes = 15;
  const locale = useRouter().locale;
  const [time, timeMeta, timeHelpers] = useField('time');
  const basketIds = useSelector(
    (state: AppState) => state.header.data.basketIds,
  );
  const refetchBasketToggle = useSelector(
    (state: AppState) => state.header.refetchBasketToggle,
  );
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const [selectedDate, setSelectedDate] = useState(
    new Date(date.value.year, date.value.month, date.value.date),
  );

  const { data: basketData, isLoading: basketLoading } = useGetBasketQuery(
    {
      ids: isLoggedIn ? undefined : basketIds,
      refetchToggle: refetchBasketToggle,
      orderStatuses: [
        OrderStatusEnum.WAITING_EXECUTION,
        OrderStatusEnum.WAITING_PAYMENT,
        OrderStatusEnum.WAITING_PERFORMER,
        OrderStatusEnum.ADVANCE_PAID,
        OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE,
        OrderStatusEnum.REFUND_REQUESTED,
      ],
      page: 0,
      size: 1000,
    },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    },
  );

  const selectedEventId = useSelector(
    (state: AppState) => state.selectedEvent.id,
  );

  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isUserClient = userRole === 'ROLE_USER';
  const postInBasket =
    isUserClient && !basketLoading
      ? basketData?.basket?.some((el) => el.id_post === selectedEventId)
      : false;

  const {
    data: calendarData,
    isLoading: calendarLoading,
    error: calendarError,
  } = useGetCalendarDataByIdQuery(selectedEventId ?? 0, {
    skip: !selectedEventId,
    refetchOnMountOrArgChange: true,
  });

  const {
    data: postData,
    isLoading: postLoading,
    error: postError,
  } = useGetPostByIdQuery(
    {
      id: selectedEventId ?? 0,
      language: locale as LocalesEnum,
    },
    {
      skip: !selectedEventId,
    },
  );

  const { validateForm } = useFormikContext();

  useEffect(() => {
    if (!timeMeta.touched) {
      validateForm();
    }
  }, [timeMeta.touched, validateForm]);

  useEffect(() => {
    if (date.value) {
      handleResetTime();
      setSelectedDate(
        new Date(date.value.year, date.value.month, date.value.date),
      );
    }
  }, [date.value.year, date.value.month, date.value.date]);

  useEffect(() => {
    cache.clear();
  }, [calendarData]);

  const today = useMemo(() => {
    const todayTimestamp = new Date();
    return new Date(
      todayTimestamp.getFullYear(),
      todayTimestamp.getMonth(),
      todayTimestamp.getDate(),
    );
  }, []);

  const handleNextDay = useCallback(() => {
    const dayMs = 1000 * 60 * 60 * 24;
    const nextDay = getDayInfo(new Date(Number(selectedDate) + dayMs));
    dateHelpers.setValue({
      year: nextDay.year,
      month: nextDay.month,
      date: nextDay.date,
    });

    const defaultTime = {
      endStamp: 0,
      startStamp: 0,
    };
    timeHelpers.setValue(defaultTime);
  }, [dateHelpers, selectedDate]);

  const handlePrevDay = useCallback(() => {
    const dayMs = 1000 * 60 * 60 * 24;
    const prevDay = getDayInfo(new Date(Number(selectedDate) - dayMs));
    dateHelpers.setValue({
      year: prevDay.year,
      month: prevDay.month,
      date: prevDay.date,
    });

    const defaultTime = {
      endStamp: 0,
      startStamp: 0,
    };
    timeHelpers.setValue(defaultTime);
  }, [dateHelpers, selectedDate]);

  const isToday =
    Number(today) ===
    Number(new Date(date.value.year, date.value.month, date.value.date));

  const handleResetTime = () => {
    const defaultTime = {
      endStamp: 0,
      startStamp: 0,
    };
    timeHelpers.setValue(defaultTime);
  };

  const handleReset = () => {
    const todayInfo = getDayInfo(today);

    const defaultDate = {
      date: todayInfo.date,
      month: todayInfo.month,
      year: todayInfo.year,
    };

    const defaultTime = {
      endStamp: 0,
      startStamp: 0,
    };

    dateHelpers.setValue(defaultDate);
    timeHelpers.setValue(defaultTime);
  };

  const disablePrevDay = (() => {
    if (isToday) {
      return true;
    }
    const startStampInfo = getDayInfo(new Date(time.value.startStamp));
    if (
      startStampInfo.year === date.value.year &&
      startStampInfo.month === date.value.month &&
      startStampInfo.date === date.value.date
    ) {
      return true;
    }
  })();

  const disableNextDay = (() => {
    if (!time.value.endStamp) {
      return false;
    }
    const endStampInfo = getDayInfo(new Date(time.value.endStamp));
    if (
      endStampInfo.year === date.value.year &&
      endStampInfo.month === date.value.month &&
      endStampInfo.date === date.value.date
    ) {
      return true;
    }
    return false;
  })();

  const header = useSelector((state: AppState) => state.header);
  const isAgent = header.data.agent;
  // const offsetMilliseconds = new Date().getTimezoneOffset() * 60;

  const todayCalendarData = useMemo(() => {
    if (!calendarData) return [];
    return calendarData.filter((item) => {
      if (
        item.beginDate * 1000 >= Number(selectedDate) &&
        item.endDate * 1000 <= Number(selectedDate) + 1000 * 60 * 60 * 24
      ) {
        if (
          item.status === CalendarStatusEnum.PRICE_DOWN_FOR_AGENT &&
          !isAgent
        ) {
          return false;
        }
        return true;
      }
      return false;
    });
  }, [calendarData, selectedDate, isAgent]);

  const basketTimeRanges = useMemo(
    () =>
      basketData?.basket?.map((order) => ({
        start: new Date(order.dateEvent * 1000),
        end: new Date(order.dateEvent * 1000 + order.duration * 3600 * 1000),
      })) || [],
    [basketData],
  );

  const intervals = useMemo(() => {
    const rawIntervals = getTimeIntervals(
      date.value.year,
      date.value.month,
      date.value.date,
      stepMinutes,
      calendarData ?? [],
    ).filter((interval) => {
      if (interval.start < time.value.startStamp) return false;
      if (+interval.start < +new Date()) return false;
      if (
        +interval.start > +time.value.endStamp &&
        time.value.startStamp &&
        time.value.endStamp
      ) {
        return false;
      }
      return true;
    });

    if (postInBasket) {
      return rawIntervals.map((interval) => {
        const hasConsideration = interval.status.some(
          (s) => s.status === CalendarStatusEnum.CONSIDERATION_OF_ORDER,
        );

        const hasOverlapWithOrders = basketTimeRanges.some(
          ({ start, end }) =>
            (interval.start >= start && interval.start <= end) ||
            (interval.end > start && interval.end <= end) ||
            (interval.start < end && interval.end > start),
        );

        const isDisabled = hasConsideration && hasOverlapWithOrders;
        return {
          ...interval,
          isDisabled,
        };
      });
    } else {
      return rawIntervals.map((interval) => ({
        ...interval,
        isDisabled: false,
      }));
    }
  }, [
    date.value.year,
    date.value.month,
    date.value.date,
    stepMinutes,
    calendarData,
    time.value.startStamp,
    time.value.endStamp,
    postInBasket,
    basketTimeRanges,
  ]);

  if (calendarLoading || postLoading) {
    return <LoaderSmall />;
  }

  if (calendarError || postError) {
    return <ErrorContainer title="Произошла ошибка" />;
  }

  const conditions = postData?.conditions;

  return (
    <>
      <div className="mb-6">
        {todayCalendarData.length > 0 && (
          <FancyTable
            tableHeader="Календарь исполнителя"
            data={todayCalendarData.map((item) => {
              return {
                title: (() => {
                  switch (item.status) {
                    case CalendarStatusEnum.BUSY:
                      return 'Исполнитель занят';
                    case CalendarStatusEnum.DAY_OFF:
                      return 'Исполнитель занят';
                    case CalendarStatusEnum.NOT_FULLY_OCCUPIED:
                      return 'Исполнитель занят';
                    case CalendarStatusEnum.CONSIDERATION_OF_ORDER:
                      return 'Исполнитель возможно будет занят';
                    case CalendarStatusEnum.PRICE_UP:
                      return `Цена повышена (${item.changePrice}%)`;
                    case CalendarStatusEnum.PRICE_DOWN:
                      return `Цена снижена (${item.changePrice}%)`;
                    case CalendarStatusEnum.PRICE_DOWN_FOR_AGENT:
                      return `Для агента цена снижена (${item.changePrice}%)`;
                    default:
                      return '';
                  }
                })(),
                values: [
                  `${formatTimestamp(
                    // new Date(item.beginDate * 1000 + offsetMilliseconds * 1000),
                    // locale as LocalesEnum,
                    new Date(item.beginDate * 1000),
                    locale as LocalesEnum,
                  )} - ${formatTimestamp(
                    // new Date(item.endDate * 1000 + offsetMilliseconds * 1000),
                    // locale as LocalesEnum,
                    new Date(item.endDate * 1000),
                    locale as LocalesEnum,
                  )}`,
                ],
              };
            })}
          />
        )}
        <div className="flex w-full justify-between items-center my-6">
          <button
            onClick={handleReset}
            type="button"
            className="btn-transparent p-2"
          >
            Сброс
          </button>
          <div className="flex space-x-4 items-center">
            <ArrowLeftIcon
              strokeWidth={4}
              onClick={handlePrevDay}
              className={clsx(
                { 'opacity-50 pointer-events-none': disablePrevDay },
                { 'pointer-events-auto': !disablePrevDay },
                'h-[20px] w-[26px] stroke-iqGradientColor hover:stroke-iqDarkGradientColor transition-colors duration-200',
              )}
            />
            <div className="text">
              {returnDayMonth(
                date.value.year,
                date.value.month,
                date.value.date,
                locale as LocalesEnum,
              )}
            </div>
            <ArrowRightIcon
              onClick={handleNextDay}
              strokeWidth={4}
              className={clsx(
                { 'opacity-50, pointer-events-none': disableNextDay },
                { 'pointer-events-auto': !disableNextDay },
                'h-[20px] w-[26px] stroke-iqGradientColor cursor-pointer hover:stroke-iqDarkGradientColor transition-colors duration-200',
              )}
            />
          </div>
        </div>
        {calendarData &&
          postData &&
          conditions &&
          intervals &&
          intervals.length > 0 && (
            <div className="w-full grid grid-cols-4 gap-x-2 gap-y-4 py-4 px-6 rounded-iqS bg-iqPurple">
              {intervals.map((interval, index) => (
                <HourMinuteButton
                  key={`time-button-${interval.start}-${interval.end}`}
                  interval={interval}
                  calendarData={calendarData}
                  conditions={conditions}
                  index={index}
                  isDisabled={interval.isDisabled}
                />
              ))}
            </div>
          )}
      </div>
      {time.value.startStamp > 0 && time.value.endStamp > 0 && (
        <div className="w-full mt-6 animate-fadein">
          <FancyTable
            data={[
              {
                title: 'Время начала',
                values: [
                  formatTimestamp(
                    new Date(time.value.startStamp),
                    locale as LocalesEnum,
                  ),
                ],
              },
              {
                title: 'Время окончания',
                values: [
                  formatTimestamp(
                    new Date(time.value.endStamp),
                    locale as LocalesEnum,
                  ),
                ],
              },
            ]}
          />
        </div>
      )}
    </>
  );
};

export default TimeSelectionForm;

export const formatTimestamp = (t: Date, loc: LocalesEnum) => {
  return t.toLocaleString(loc, {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getTimeIntervals = (
  year: number,
  month: number,
  day: number,
  step: number,
  calendarData: CalendarDataType[],
) => {
  let intervals: TimeIntervalType[] = [];
  for (let i = 0; i < 24; i++) {
    const hour: TimeIntervalType[] = [];
    for (let m = 0; m < 60; m += step) {
      const startStamp = new Date(year, month, day, i, m);
      const endStamp = new Date(Number(startStamp) + 1000 * 60 * step);
      const newStatus = getIntervalCalendarStatus(startStamp, calendarData);

      hour.push({
        start: startStamp,
        end: endStamp,
        selected: false,
        status: newStatus,
      });
    }
    intervals = intervals.concat(hour);
  }
  return intervals;
};

export const getHourMinuteString = (stamp: Date) => {
  //tested
  const hours = stamp.getHours();
  const minute = stamp.getMinutes();
  return `${hours > 9 ? hours : '0' + hours}:${
    minute > 9 ? minute : '0' + minute
  }`;
};

export interface CalendarDataType {
  id: number;
  beginDate: number;
  endDate: number;
  changePrice: number;
  status: CalendarStatusEnum;
}

const cache = new Map<string, Map<string, ButtonStatusType[]>>();

export const getIntervalCalendarStatus = (
  timestamp: Date,
  calendarData: CalendarDataType[],
) => {
  const dateKey = timestamp.toISOString().split('T')[0];
  const timeKey = timestamp.toISOString().split('T')[1];

  if (cache.has(dateKey)) {
    const dayCache = cache.get(dateKey);
    if (dayCache?.has(timeKey)) {
      return dayCache.get(timeKey) || [];
    }
  }

  const timestampMs = timestamp.getTime();
  const statuses: ButtonStatusType[] = [];

  calendarData.forEach((item) => {
    const beginDateMs = new Date(item.beginDate).getTime();
    const endDateMs = new Date(item.endDate).getTime();

    if (timestampMs >= beginDateMs && timestampMs <= endDateMs) {
      statuses.push({
        status: item.status,
        changePrice: item.changePrice,
      });
    }
  });

  if (!cache.has(dateKey)) {
    cache.set(dateKey, new Map());
  }
  cache.get(dateKey)?.set(timeKey, statuses);

  return statuses;
};

export enum CalendarStatusEnum {
  NORMAL = 'NORMAL',
  PRICE_UP = 'PRICE_UP',
  PRICE_DOWN = 'PRICE_DOWN',
  BUSY = 'BUSY',
  PRICE_DOWN_FOR_AGENT = 'PRICE_DOWN_FOR_AGENT',
  NOT_FULLY_OCCUPIED = 'NOT_FULLY_OCCUPIED',
  DAY_OFF = 'DAY_OFF',
  /** на рассмотрении заказа */
  CONSIDERATION_OF_ORDER = 'CONSIDERATION_OF_ORDER',
}

export interface ButtonStatusType {
  status: CalendarStatusEnum;
  changePrice?: number;
}

export const returnDayMonth = (
  year: number,
  month: number,
  day: number,
  loc: LocalesEnum,
) => {
  // TESTED
  const date = new Date(year, month, day);
  return toTitleCase(
    date.toLocaleString(loc, { day: 'numeric', month: 'short' }),
  );
};

export interface TimeIntervalType {
  start: Date;
  end: Date;
  selected: boolean;
  status: ButtonStatusType[];
}
