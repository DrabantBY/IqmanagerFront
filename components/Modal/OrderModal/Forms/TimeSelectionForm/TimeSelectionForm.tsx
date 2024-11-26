import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/outline";
import { useField, useFormikContext } from "formik";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import {
  useGetCalendarDataByIdQuery,
  useGetPostByIdQuery,
} from "../../../../../store/api/iqmApi";
import { AppState } from "../../../../../store/store";
import { toTitleCase } from "../../../../../utils/strings/toTitleCase";
import FancyTable from "../../../../UI/FancyTable/FancyTable";
import { LocalesEnum } from "../../../LanguageAndLocation/LanguageSelection";
import { getDayInfo } from "../../OrderModal";
import { HourMinuteButton } from "./components/HourMinuteButton";

const TimeSelectionForm = () => {
  const { t } = useTranslation("modals");
  const [date, , dateHelpers] = useField("date");
  const stepMinutes = 15;
  const locale = useRouter().locale;
  const [time, timeMeta, timeHelpers] = useField("time");

  const selectedEventId = useSelector(
    (state: AppState) => state.selectedEvent.id
  );

  const {
    data: calendarData,
    isLoading: calendarLoading,
    error: calendarError,
  } = useGetCalendarDataByIdQuery(selectedEventId);
  const {
    data: postData,
    isLoading: postLoading,
    error: postError,
  } = useGetPostByIdQuery({
    id: selectedEventId,
    language: locale as LocalesEnum,
  });
  const selectedDate = new Date(
    date.value.year,
    date.value.month,
    date.value.date
  );
  const todayTimestamp = new Date();
  const today = new Date(
    todayTimestamp.getFullYear(),
    todayTimestamp.getMonth(),
    todayTimestamp.getDate()
  );

  const handleNextDay = () => {
    const dayMs = 1000 * 60 * 60 * 24;
    const nextDay = getDayInfo(new Date(Number(selectedDate) + dayMs));
    dateHelpers.setValue({
      year: nextDay.year,
      month: nextDay.month,
      date: nextDay.date,
    });
  };
  const handlePrevDay = () => {
    const dayMs = 1000 * 60 * 60 * 24;
    const prevDay = getDayInfo(new Date(Number(selectedDate) - dayMs));
    dateHelpers.setValue({
      year: prevDay.year,
      month: prevDay.month,
      date: prevDay.date,
    });
  };

  const isToday =
    Number(today) ===
    Number(new Date(date.value.year, date.value.month, date.value.date));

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
  const offsetMilliseconds = new Date().getTimezoneOffset() * 60;

  const todayCalendarData = (() => {
    return calendarData.filter((item) => {
      if (
        item.beginDate * 1000 + offsetMilliseconds * 1000 >=
          Number(selectedDate) &&
        item.endDate * 1000 + offsetMilliseconds * 1000 <=
          Number(selectedDate) + 1000 * 60 * 60 * 24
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
  })();

  const { validateForm } = useFormikContext();
  useEffect(() => {
    if (!timeMeta.touched) {
      validateForm();
    }
  }, [timeMeta.touched, validateForm]);

  return (
    <>
      <div className="">
        {todayCalendarData.length > 0 && (
          <FancyTable
            tableHeader={t("performer-calendar")}
            data={todayCalendarData.map((item) => {
              return {
                title: (() => {
                  switch (item.status) {
                    case CalendarStatusEnum.BUSY:
                      return t("performer-busy");
                    case CalendarStatusEnum.PRICE_UP:
                      return t("price-up") + ` (${item.changePrice}%)`;
                    case CalendarStatusEnum.PRICE_DOWN:
                      return t("price-down") + ` (${item.changePrice}%)`;
                    case CalendarStatusEnum.PRICE_DOWN_FOR_AGENT:
                      return t("price-down-agent") + ` (${item.changePrice}%)`;
                    default:
                      break;
                  }
                })(),
                values: [
                  `${formatTimestamp(
                    new Date(item.beginDate * 1000 + offsetMilliseconds * 1000),
                    locale as LocalesEnum
                  )} - ${formatTimestamp(
                    new Date(item.endDate * 1000 + offsetMilliseconds * 1000),
                    locale as LocalesEnum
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
            className="btn-transparent"
          >
            {t("reset")}
          </button>
          <div className="flex space-x-4">
            <button
              onClick={handlePrevDay}
              type="button"
              disabled={disablePrevDay}
              className={`w-8 h-8 flex items-center justify-center rounded ${
                disablePrevDay ? "opacity-50" : ""
              } bg-slate-50 hover:bg-slate-100 transition-colors`}
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <div className="text-lg font-medium">
              {returnDayMonth(
                date.value.year,
                date.value.month,
                date.value.date,
                locale as LocalesEnum
              )}
            </div>
            <button
              onClick={handleNextDay}
              disabled={disableNextDay}
              type="button"
              className={`w-8 h-8 flex items-center justify-center rounded ${
                disableNextDay ? "opacity-50" : ""
              } bg-slate-50 hover:bg-slate-100 transition-colors`}
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
        {calendarData && postData && (
          <div className="w-full grid grid-cols-4 gap-x-2 gap-y-4">
            {getTimeIntervals(
              date.value.year,
              date.value.month,
              date.value.date,
              stepMinutes,
              calendarData
            )
              .filter((interval) => {
                if (interval.start < time.value.startStamp) {
                  return false;
                }
                if (Number(interval.start) < Number(new Date())) {
                  return false;
                }
                if (
                  Number(interval.start) > Number(time.value.endStamp) &&
                  time.value.startStamp &&
                  time.value.endStamp
                ) {
                  return false;
                }
                return true;
              })
              .map((interval, index) => {
                return (
                  <HourMinuteButton
                    key={`time-button-${interval.start}-${interval.end}`}
                    interval={interval}
                    calendarData={calendarData}
                    conditions={postData.conditions}
                    index={index}
                  />
                );
              })}
          </div>
        )}
      </div>
      {time.value.startStamp > 0 && time.value.endStamp > 0 && (
        <div className="w-full mt-6 animate-fadein">
          <FancyTable
            data={[
              {
                title: t("start-time"),
                values: [
                  formatTimestamp(
                    new Date(time.value.startStamp),
                    locale as LocalesEnum
                  ),
                ],
              },
              {
                title: t("end-time"),
                values: [
                  formatTimestamp(
                    new Date(time.value.endStamp),
                    locale as LocalesEnum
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
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getTimeIntervals = (
  year: number,
  month: number,
  day: number,
  step: number,
  calendarData: CalendarDataType[]
) => {
  let intervals: TimeIntervalType[] = [];
  for (let i = 0; i < 24; i++) {
    const hour: TimeIntervalType[] = [];
    for (let m = 0; m < 60; m += step) {
      const startStamp = new Date(year, month, day, i, m);
      const endStamp = new Date(Number(startStamp) + 1000 * 60 * step);
      hour.push({
        start: startStamp,
        end: endStamp,
        selected: false,
        status: getIntervalCalendarStatus(startStamp, calendarData),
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
  return `${hours > 9 ? hours : "0" + hours}:${
    minute > 9 ? minute : "0" + minute
  }`;
};

export type CalendarDataType = {
  id: number;
  beginDate: number;
  endDate: number;
  changePrice: number;
  status: CalendarStatusEnum;
};

export const getIntervalCalendarStatus = (
  timestamp: Date,
  calendarData: CalendarDataType[]
) => {
  // TESTED
  const statuses: ButtonStatusType[] = [];
  const offsetMilliseconds = new Date().getTimezoneOffset() * 60;

  calendarData.forEach((item) => {
    if (
      Number(timestamp) / 1000 <= item.endDate + offsetMilliseconds &&
      Number(timestamp) / 1000 >= item.beginDate + offsetMilliseconds
    ) {
      statuses.push({
        status: item.status,
        changePrice: item.changePrice,
      });
    }
  });

  return statuses;
};

export enum CalendarStatusEnum {
  NORMAL = "NORMAL",
  PRICE_UP = "PRICE_UP",
  PRICE_DOWN = "PRICE_DOWN",
  BUSY = "BUSY",
  PRICE_DOWN_FOR_AGENT = "PRICE_DOWN_FOR_AGENT",
}

export type ButtonStatusType = {
  status: CalendarStatusEnum;
  changePrice?: number;
};

export const returnDayMonth = (
  year: number,
  month: number,
  day: number,
  loc: LocalesEnum
) => {
  // TESTED
  const date = new Date(year, month, day);
  return toTitleCase(
    date.toLocaleString(loc, { day: "numeric", month: "short" })
  );
};

export type TimeIntervalType = {
  start: Date;
  end: Date;
  selected: boolean;
  status: ButtonStatusType[];
};
