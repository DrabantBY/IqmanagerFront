import ArrowLeftIcon from 'public/assets/svg/arrow-prev.svg';
import ArrowRightIcon from 'public/assets/svg/arrow-next.svg';
import clsx from 'clsx';
import { useField } from 'formik';
import { useRouter } from 'next/router';
import React, { Fragment } from 'react';
import { LocalesEnum } from '../../../../../../Modal/LanguageAndLocation/LanguageSelection';
import {
  generateMonth,
  returnYearMonthString,
  getWeekdaysByLocale,
} from '../../../../../../Modal/OrderModal/Forms/DateSelectionForm/DateSelectionForm';
import Button from '../../../../../../UI/Buttons/Button';
import { CalendarEvent } from '../../model/types/calendarEventTypes';
import {
  mapDatesToStatusClassName,
  transformEventStatus,
} from '../../model/utils/transformEvent';
import {
  DateType,
  DayTypeEnum,
  getDayInfo,
} from 'components/Modal/OrderModal/util/helpers';

const PerformerCalendar = ({
  currentCalendar,
  selectedDates,
  events,
}: {
  currentCalendar: string;
  selectedDates: string;
  events: CalendarEvent[];
}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [value, meta, helpers] = useField(currentCalendar);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selected, selectedMeta, selectedHelpers] = useField(selectedDates);

  const dates = events?.map((event) => {
    return {
      date: new Date(event.beginDate).toLocaleDateString(),
      status: transformEventStatus(event),
    };
  });

  const today = getDayInfo(new Date());
  const router = useRouter();
  const locale = router.locale;
  const month = generateMonth(value.value.year, value.value.month);
  // console.log('month', month)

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
    if (date.year === null || date.month === null || date.date === null) return;

    const ts = Number(new Date(date.year, date.month, date.date));
    if (selected.value.includes(ts)) {
      selectedHelpers.setValue(selected.value.filter((item) => item !== ts));
    } else {
      selectedHelpers.setValue([...selected.value, ts]);
    }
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
      const { year, month: m, date } = item;

      if (
        item.type === DayTypeEnum.AVAILABLE &&
        year !== null &&
        m !== null &&
        date !== null
      ) {
        const newItem = Number(new Date(year, m, date));
        res.push(newItem);
      }
    });

    selectedHelpers.setValue(res);
  };

  const handleClearAll = () => {
    selectedHelpers.setValue([]);
  };
  return (
    <Fragment key={'Date Selection Form'}>
      <div className="flex flex-col gap-y-4">
        <div className="flex gap-x-4 md:flex-row sm:flex-col gap-y-4">
          <div
            id="PerformerCalendar"
            className="bg-iqPurple rounded-iqM py-4 px-4 w-[304px] md:mx-0 sm:mx-auto"
          >
            <div className="flex w-full justify-between items-center mb-3">
              <ArrowLeftIcon
                strokeWidth={4}
                onClick={goMonthBack}
                className={clsx(
                  {
                    'opacity-50 pointer-events-none':
                      value.value.year === today.year &&
                      value.value.month === today.month,
                    'opacity-100 pointer-events-auto cursor-pointer hover:stroke-iqDarkGradientColor transition-colors duration-200':
                      !(
                        value.value.year === today.year &&
                        value.value.month === today.month
                      ),
                  },
                  'h-[20px] w-[26px] stroke-iqGradientColor',
                )}
              />
              <div className="boldText text-white">
                {returnYearMonthString(
                  value.value.year,
                  value.value.month,
                  locale as LocalesEnum,
                )}
              </div>
              <ArrowRightIcon
                onClick={goMonthForward}
                strokeWidth={4}
                className={clsx(
                  'h-[20px] w-[26px] stroke-iqGradientColor cursor-pointer hover:stroke-iqDarkGradientColor transition-colors duration-200',
                )}
              />
            </div>
            <div className="w-full">
              {/* WEEKDAY NAMES */}
              <div className="grid grid-cols-7">
                {getWeekdaysByLocale(month[2], locale as LocalesEnum).map(
                  (weekday) => (
                    <span
                      id="WEEKDAY"
                      key={`weekday-name-${weekday}`}
                      className="overflow-hidden text text-center textGradient"
                    >
                      {weekday}
                    </span>
                  ),
                )}
              </div>
            </div>
            <div className="mt-3">
              {month.map((week, index) => (
                <div key={`week-${index}`} className="grid grid-cols-7">
                  {week.map((date, index) => {
                    const isValidDate =
                      date.year !== null &&
                      date.month !== null &&
                      date.date !== null;

                    const isSelected = isValidDate
                      ? selected.value.includes(
                          Number(
                            new Date(
                              date.year as number,
                              date.month as number,
                              date.date as number,
                            ),
                          ),
                        )
                      : false;

                    const className = mapDatesToStatusClassName(date, dates);
                    return (
                      <div
                        className="flex items-center justify-center"
                        key={`calendar-date-val-${date.date}-${index}`}
                      >
                        <button
                          type="button"
                          disabled={date.type === DayTypeEnum.NOT_AVAILABLE}
                          onClick={() => handleClickDay(date)}
                          className={clsx(
                            className,
                            {
                              'pointer-events-none opacity-50 select-none bg-iqDarkGray':
                                date.type === DayTypeEnum.NOT_AVAILABLE,
                              'opacity-0 hidden select-none': !date.date,
                              'bg-iqGradient text-white font-medium hover:bg-iqDarkGradientColor transition-colors duration-200':
                                date.date && isSelected,
                              'bg-transparent hover:bg-iqGradient transition-colors duration-200 text-white':
                                !((date.date && isSelected) || className),
                            },
                            'shrink-0 h-5 w-5 transition-colors select-none mb-2 rounded-full p-2 md:p-3 flex items-center justify-center aspect-w-1 aspect-h-1',
                          )}
                        >
                          {date.date}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-y-4">
            <h2 className="boldText">Статус дня</h2>
            <div className="flex gap-x-1">
              <div className="w-6 h-6 rounded-full bg-iqBlue"></div>
              <span>-выходной</span>
            </div>
            <div className="flex gap-x-1">
              <div className="w-6 h-6 rounded-full bg-iqGreen"></div>
              <span>-готов к работе</span>
            </div>
            <div className="flex gap-x-1">
              <div className="w-6 h-6 rounded-full bg-iqLightGreen"></div>
              <span>-на рассмотрении заказа</span>
            </div>
            <div className="flex gap-x-1">
              <div className="w-6 h-6 rounded-full bg-iqYellow"></div>
              <span>-занят мероприятием не полностью</span>
            </div>
            <div className="flex gap-x-1">
              <div className="w-6 h-6 rounded-full bg-iqRed"></div>
              <span>-занят мероприятием</span>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col gap-y-3">
          <h2 className="boldText">Что нужно сделать?</h2>
          <p className="smallText">
            Выберите даты в календаре, в которые Вы Не готовы работать (по
            одной, либо за целый месяц), добавив при необходимости ограничения
            по времени. Нажмите &quot;Добавить в выходные&quot;.Если же Вы
            хотите внести изменения по цене - выберите дату, внесите изменения и
            нажмите &quot;Добавить в изменения цен&quot;.
          </p>
          <div className="flex gap-x-3">
            <Button
              type="button"
              onClick={handleClickAll}
              style="GHOST"
              title="Выбрать весь месяц"
            />

            <Button
              type="button"
              onClick={handleClearAll}
              style="GHOST"
              title="Очистить"
            />
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default PerformerCalendar;
