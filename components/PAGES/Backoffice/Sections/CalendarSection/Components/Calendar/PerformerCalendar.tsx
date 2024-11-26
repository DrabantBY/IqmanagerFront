import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/outline";
import { useField } from "formik";
import { useRouter } from "next/router";
import React, { Fragment } from "react";
import { LocalesEnum } from "../../../../../../Modal/LanguageAndLocation/LanguageSelection";
import {
  generateMonth,
  returnYearMonthString,
  getWeekdaysByLocale,
} from "../../../../../../Modal/OrderModal/Forms/DateSelectionForm/DateSelectionForm";
import {
  getDayInfo,
  DayTypeEnum,
  DateType,
} from "../../../../../../Modal/OrderModal/OrderModal";

const PerformerCalendar = ({
  currentCalendar,
  selectedDates,
}: {
  currentCalendar: string;
  selectedDates: string;
}) => {
  const [value, meta, helpers] = useField(currentCalendar);
  const [selected, selectedMeta, selectedHelpers] = useField(selectedDates);
  const today = getDayInfo(new Date());
  const router = useRouter();
  const locale = router.locale;
  const month = generateMonth(value.value.year, value.value.month);
  const goMonthBack = () => {
    const prevMonth = new Date(value.value.year, value.value.month - 1);
    if (Number(prevMonth) === Number(new Date(today.year, today.month))) {
      helpers.setValue({
        date: today.date,
        year: prevMonth.getFullYear(),
        month: prevMonth.getMonth(),
      });
      return;
    }
    helpers.setValue({
      date: 1,
      year: prevMonth.getFullYear(),
      month: prevMonth.getMonth(),
    });
  };
  const handleClickDay = (date: DateType) => {
    const ts = Number(new Date(date.year, date.month, date.date));
    if (selected.value.includes(ts)) {
      selectedHelpers.setValue(selected.value.filter((item) => item !== ts));
    } else {
      selectedHelpers.setValue([...selected.value, ts]);
    }
    // selectedHelpers.setValue([...]);
  };
  const goMonthForward = () => {
    const nextMonth = new Date(value.value.year, value.value.month + 1);
    helpers.setValue({
      ...value.value,
      year: nextMonth.getFullYear(),
      month: nextMonth.getMonth(),
      date: 1,
    });
  };

  const handleClickAll = () => {
    const res: number[] = [];
    month.flat().forEach((item) => {
      if (item.type === DayTypeEnum.AVAILABLE) {
        const newItem = Number(new Date(item.year, item.month, item.date));
        res.push(newItem);
      }
    });
    selectedHelpers.setValue(res);
  };
  const handleClearAll = () => {
    selectedHelpers.setValue([]);
  };
  return (
    <Fragment key={"Date Selection Form"}>
      <div className="flex w-full justify-between items-center mb-6">
        <span
          onClick={goMonthBack}
          className={`h-8 w-8 rounded-md  p-1 mx-1 cursor-pointer ${
            value.value.year === today.year && value.value.month === today.month
              ? "bg-slate-100 opacity-30 pointer-events-none"
              : "bg-slate-100 hover:bg-slate-200"
          }`}
        >
          <ChevronLeftIcon className="h-full w-auto" />
        </span>
        <div className="text-lg font-medium">
          {returnYearMonthString(
            value.value.year,
            value.value.month,
            locale as LocalesEnum
          )}
        </div>
        <span
          onClick={goMonthForward}
          className="h-8 w-8 bg-slate-100 hover:bg-slate-200 rounded-md  p-1 mx-1 cursor-pointer"
        >
          <ChevronRightIcon className="h-full w-auto" />
        </span>
      </div>
      <div className="w-full">
        {/* WEEKDAY NAMES */}
        <div className="grid grid-cols-7">
          {getWeekdaysByLocale(month[2], locale as LocalesEnum).map(
            (weekday) => (
              <span
                key={`weekday-name-${weekday}`}
                className="text-lg overflow-hidden font-medium text-center  text-slate-800"
              >
                {weekday}
              </span>
            )
          )}
        </div>
      </div>
      <div className="mt-6">
        {month.map((week, index) => (
          <div key={`week-${index}`} className="grid grid-cols-7">
            {week.map((date, index) => {
              const isSelected = selected.value.includes(
                Number(new Date(date.year, date.month, date.date))
              );

              return (
                <div
                  className="flex items-center justify-center "
                  key={`calendar-date-val-${date.date}-${index}`}
                >
                  <button
                    type="button"
                    disabled={date.type === DayTypeEnum.NOT_AVAILABLE}
                    onClick={() => handleClickDay(date)}
                    className={`shrink-0 h-9 w-9 transition-colors select-none ${
                      date.date
                        ? `${
                            isSelected
                              ? "bg-indigo-700 text-white font-medium hover:bg-indigo-600"
                              : "bg-white hover:bg-slate-200"
                          } cursor-pointer`
                        : "opacity-0 hidden select-none"
                    }
        ${
          date.type === DayTypeEnum.NOT_AVAILABLE
            ? "pointer-events-none opacity-30 select-none"
            : ""
        }
        
        mb-2 rounded-full p-2 md:p-3 flex items-center justify-center aspect-w-1 aspect-h-1`}
                  >
                    {date.date}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="w-full mt-4">
        <button onClick={handleClickAll} className="btn-transparent">
          Выбрать весь месяц
        </button>
        <button onClick={handleClearAll} className="btn-transparent ml-4">
          Очистить
        </button>
      </div>
    </Fragment>
  );
};

export default PerformerCalendar;
