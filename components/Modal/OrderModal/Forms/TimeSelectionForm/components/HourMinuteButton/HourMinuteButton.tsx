import { useField } from "formik";
import { useTranslation } from "next-i18next";
import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNotification } from "../../../../../../../store/Notifications/notificationsSlice";
import { ConditionsType } from "../../../../../../../store/Posts/postByIdSlice";
import { AppState } from "../../../../../../../store/store";
import {
  CalendarDataType,
  CalendarStatusEnum,
  getHourMinuteString,
  TimeIntervalType,
} from "../../TimeSelectionForm";
import CalendarNoteIndicator from "./CalendarNoteIndicator";
import CalendarNotePopup from "./CalendarNotePopup";
import IntervalStartIndicator from "./IntervalStartIndicator";

export const HourMinuteButton = ({
  interval,
  calendarData,
  conditions,
  index,
}: {
  interval: TimeIntervalType;
  calendarData: CalendarDataType[];
  conditions: ConditionsType;
  index: number;
}) => {
  const { t } = useTranslation("modals");
  const [time, meta, helpers] = useField("time");
  const dispatch = useDispatch();
  const allStatuses = interval.status.map((item) => item.status);
  const status: TimeButtonStatusEnum = allStatuses.includes(
    CalendarStatusEnum.BUSY
  )
    ? TimeButtonStatusEnum.busy
    : Number(interval.start) === Number(time.value.startStamp)
    ? TimeButtonStatusEnum.rangeStart
    : Number(interval.start) === Number(time.value.endStamp)
    ? TimeButtonStatusEnum.rangeEnd
    : Number(interval.start) < Number(time.value.endStamp) &&
      Number(interval.start) > Number(time.value.startStamp)
    ? TimeButtonStatusEnum.inRange
    : TimeButtonStatusEnum.notSelected;

  const timeIntervalOk = (start: Date, end: Date) => {
    const busyIntervals = calendarData.filter(
      (item) => item.status === CalendarStatusEnum.BUSY
    );
    const offsetMilliseconds = new Date().getTimezoneOffset() * 60;

    let isOk = true;
    busyIntervals.forEach((busyInt) => {
      if (
        busyInt.beginDate + offsetMilliseconds <= Number(end) / 1000 &&
        busyInt.endDate + offsetMilliseconds >= Number(end) / 1000
      ) {
        isOk = false;
      }
      if (
        busyInt.beginDate + offsetMilliseconds >= Number(start) / 1000 &&
        busyInt.beginDate + offsetMilliseconds <= Number(end) / 1000
      ) {
        isOk = false;
      }
    });

    const selectedDuration = (Number(end) - Number(start)) / 1000 / 60 / 60;
    if (conditions.maxTime && selectedDuration > conditions.maxTime) {
      isOk = false;
      dispatch(
        addNotification({
          styles: "ERROR",
          message: t("max-duration") + " " + conditions.maxTime,
        })
      );
      return isOk;
    }
    if (
      conditions.minTime &&
      selectedDuration < conditions.minTime &&
      selectedDuration !== 0
    ) {
      isOk = false;
      dispatch(
        addNotification({
          styles: "ERROR",
          message: t("min-duration") + " " + conditions.minTime,
        })
      );
      return isOk;
    }
    console.log(selectedDuration);

    if (!isOk) {
      dispatch(
        addNotification({ styles: "ERROR", message: t("timerange-busy") })
      );
    }
    return isOk;
  };

  const handleSelect = () => {
    if (
      !timeIntervalOk(
        time.value.startStamp ? time.value.startStamp : interval.start,
        interval.start
      )
    ) {
      return;
    }
    if (time.value.startStamp && time.value.endStamp) {
      helpers.setValue({
        endStamp: 0,
        startStamp: 0,
      });
      return;
    }
    // Handle Time Start Selection
    if (!time.value.startStamp) {
      helpers.setValue({
        ...time.value,
        startStamp: Number(interval.start),
      });
      return;
    }
    if (Number(time.value.startStamp) === Number(interval.start)) {
      helpers.setValue({
        endStamp: 0,
        startStamp: 0,
      });
      return;
    }

    // Handle time End selection
    if (time.value.startStamp && !time.value.endStamp) {
      helpers.setValue({
        ...time.value,
        endStamp: Number(interval.start),
      });
      return;
    }
  };

  const buttonRef = useRef<HTMLDivElement>(null);
  const [mouseCoords, setMouseCoords] = useState({
    x: 0,
    y: 0,
  });

  const header = useSelector((state: AppState) => state.header);
  const isAgent = header.data.agent;
  const calendarText = (() => {
    let res = "";
    interval.status.forEach((status) => {
      if (
        status.status === CalendarStatusEnum.PRICE_DOWN_FOR_AGENT &&
        !isAgent
      ) {
        return;
      }
      switch (status.status) {
        case CalendarStatusEnum.BUSY:
          res += `${t("timerange-busy")}\n\n`;
          break;
        case CalendarStatusEnum.PRICE_DOWN:
          res += `${t("price-down")} (${status.changePrice}%)\n\n`;
          break;
        case CalendarStatusEnum.PRICE_DOWN_FOR_AGENT:
          res += `${t("price-down-agent")} (${status.changePrice}%)\n\n`;
          break;
        case CalendarStatusEnum.PRICE_UP:
          res += `${t("price-up")} (${status.changePrice}%)\n\n`;
          break;
        default:
          break;
      }
    });

    return res.trim();
  })();
  return (
    <div
      ref={buttonRef}
      onMouseMove={(e) => {
        if (!buttonRef.current) {
          return;
        }
        const rect = buttonRef.current.getBoundingClientRect();
        const newX = e.clientX - rect.x;
        const newY = e.clientY - rect.y;
        setMouseCoords({
          x: newX,
          y: newY,
        });
      }}
      onClick={handleSelect}
      className={`w-full group relative font-medium text-sm rounded text-center cursor-pointer py-[10px] px-2 bg-slate-100
  ${
    status === TimeButtonStatusEnum.rangeStart
      ? "bg-green-200"
      : status === TimeButtonStatusEnum.rangeEnd
      ? "bg-green-200"
      : status === TimeButtonStatusEnum.inRange
      ? "bg-green-100"
      : status === TimeButtonStatusEnum.busy
      ? "bg-red-200"
      : "bg-slate-100/70 hover:bg-slate-100"
  }
  ${interval.status}
  `}
      key={`${interval.start}-interval`}
    >
      {interval.status.length > 0 &&
        time.value.startStamp !== Number(interval.start) && (
          <CalendarNotePopup
            interval={interval}
            mouseCoords={mouseCoords}
            index={index}
            text={calendarText}
          />
        )}
      {interval.status.length > 0 && (
        <CalendarNoteIndicator status={interval.status} />
      )}

      {Number(interval.start) === time.value.startStamp &&
        !time.value.endStamp && <IntervalStartIndicator text={calendarText} />}

      {getHourMinuteString(interval.start)}
    </div>
  );
};

export enum TimeButtonStatusEnum {
  rangeStart,
  rangeEnd,
  inRange,
  notSelected,
  busy,
}
