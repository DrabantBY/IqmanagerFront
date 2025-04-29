import { Form, Formik, FormikBag, FormikValues } from 'formik';
import { useMemo, useState } from 'react';
import { addNotification } from '../../../../../store/Notifications/notificationsSlice';
import Button from '../../../../UI/Buttons/Button';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { LoaderSmall } from '../../../../UI/Loaders/LoaderSmall';
import ClientPagination from '../../../../UI/Pagination/ClientPagination';
import Pagination from '../../../../UI/Pagination/Pagination';
import { Select } from '../../../../UI/Select/Select';
import PerformerCalendar from './Components/Calendar/PerformerCalendar';
import { CalendarEventsGrid } from './Components/CalendarEventsGrid/CalendarEventsGrid';
import { PriceChange } from './Components/PriceChange/PriceChange';
import { TimeSelection } from './Components/TimeSelection/TimeSselection';
import {
  useAddNewCalendarEventMutation,
  useCalendarsWithPostSelectQuery,
  useGetCalendarQuery,
} from './model/api/calendarEventApi';
import { getSubmitData } from './model/utils/getSubmitForm';
import { validateNewEventTime } from './model/utils/validateNewEventTime';
import { useAppDispatch } from '../../../../../store/store';

const CalendarSection = () => {
  const now = new Date();
  const [eventsPerPage, setEventsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCalendar, setSelectedCalendar] = useState<number | null>(null);

  const dispatch = useAppDispatch();
  const [sendNewEventData] = useAddNewCalendarEventMutation();

  const { data: postCalendars, isLoading: isPostCalendarsLoading } =
    useCalendarsWithPostSelectQuery();

    const calendarQuery = useGetCalendarQuery(
      { postId: selectedCalendar ?? undefined },
      { 
        selectFromResult: ({ data, isLoading, error }) => ({
          events:        data?.calendar ?? [],
          totalEvents:   data?.size ?? 0,
          isLoading,
          error,
        }),
      },
    );
    
  const { refetch } = calendarQuery;
  const { events, totalEvents, isLoading, error } = calendarQuery;

  const currentPageEvents = useMemo(() => {
    const startIndex = (currentPage - 1) * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;
    return events.slice(startIndex, endIndex);
  }, [events, eventsPerPage, currentPage]);

  const onSubmit = async (
    values: FormikValues,
    actions: FormikBag<any, any>,
  ) => {
    const newEventData = await getSubmitData(values);
    if (!newEventData) return;

    try {
      const { isValid, conflictMessage } = validateNewEventTime(
        newEventData,
        events,
      );

      if (!isValid) {
        dispatch(
          addNotification({
            message: conflictMessage ?? 'Конфликт расписания',
            styles: 'ERROR',
          }),
        );
        return;
      }

      const newEventDataWithPostId = newEventData.map((event) => ({
        ...event,
        postId: selectedCalendar ?? undefined,
      }));

      const res = await sendNewEventData({
        events: selectedCalendar ? newEventDataWithPostId : newEventData,
        postId: selectedCalendar ?? undefined,
      }).unwrap();

      if (res !== 'Successfully add new calendar event') {
        throw new Error('Не удалось добавить событие в календарь');
      } else {
        dispatch(
          addNotification({
            message: 'Событие успешно добавлено в календарь',
            styles: 'SUCCESS',
          }),
        );
      }

      actions.resetForm();
      refetch();
    } catch (error: any) {
      dispatch(
        addNotification({
          message: error?.message ?? 'Неизвестная ошибка',
          styles: 'ERROR',
        }),
      );
    }
  };

  const calendarOptions = [
    { label: 'Календарь общий на все объявления', value: 'GENERAL' },
    ...(postCalendars
      ? postCalendars.map((post) => ({
          label: `Календарь поста № ${post}`,
          value: post,
        }))
      : []),
  ];

  const onChangeCalendar = (value: number | string) => {
    setSelectedCalendar(value === 'GENERAL' ? null : Number(value));
    setCurrentPage(1);
  };

  return (
    <div className="w-full py-4 animate-fadein flex flex-col gap-y-5">
      {isLoading || isPostCalendarsLoading ? (
        <LoaderSmall />
      ) : error ? (
        <ErrorContainer title="Произошла ошибка при загрузке календаря" />
      ) : (
        <>
          {selectedCalendar ? (
            <h2 className="boldText mb-4 ml-2">
              Календарь поста №{selectedCalendar}
            </h2>
          ) : (
            <h2 className="boldText mb-4 ml-2">
              Календарь общий на все объявления
            </h2>
          )}
          <Select
            label={'Выбрать календарь:'}
            required={false}
            name="calendarType"
            value={selectedCalendar ?? ''}
            onChange={onChangeCalendar}
            options={calendarOptions}
          />
          <Formik
            initialValues={{
              currentCalendar: {
                year: now.getFullYear(),
                month: now.getMonth(),
                date: now.getDate(),
              },
              selectedDates: [],
              timeStart: '00:00',
              timeEnd: '00:00',
              priceUp: '0',
              priceDown: '0',
            }}
            onSubmit={onSubmit}
          >
            {({ handleSubmit, values, setFieldValue }) => (
              <Form
                onSubmit={handleSubmit}
                className="animate-fadein bg-white rounded-iqL p-6 w-full flex justify-between gap-x-6 gap-y-4 md:flex-row sm:flex-col"
              >
                <PerformerCalendar
                  currentCalendar={'currentCalendar'}
                  selectedDates={'selectedDates'}
                  events={events}
                />
                <div className="flex flex-col justify-between">
                  <div>
                    <h2 className="boldText mb-3">
                      Изменения по времени и ценам:
                    </h2>
                    <p className="smallText">
                      Для Вашего удобства Вы можете ограничить выходное время на
                      выбранную дату(ы). Также Вы можете внести изменения по
                      цене для Вашего Рабочего времени, на случай если Вы хотите
                      установить наценку или скидку на выбранную дату(ы).
                    </p>
                  </div>
                  <TimeSelection />
                  <PriceChange />
                  <div className="flex gap-x-2 ">
                    <Button
                      type="submit"
                      title="Добавить в выходные"
                      style="FANCY"
                      disabled={
                        values.selectedDates.length === 0 ||
                        values.priceUp > 0 ||
                        values.priceDown > 0
                      }
                      onClick={() => {
                        setFieldValue('button', 'weekend');
                      }}
                    />
                    <Button
                      type="submit"
                      title="Добавить в изменения цен"
                      style="FANCY"
                      disabled={
                        values.selectedDates.length === 0 ||
                        (Number(values.priceUp) === 0 &&
                          Number(values.priceDown) === 0)
                      }
                      onClick={() => {
                        setFieldValue('button', 'price');
                      }}
                    />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
          <h2 className="boldText mb-4">
            Список заявленных выходных дней, либо дней с изменениями по цене:
          </h2>
          {events && (
            <CalendarEventsGrid
              events={currentPageEvents}
              refetchEvents={refetch}
            />
          )}
          {totalEvents > eventsPerPage && (
            <ClientPagination
              events={events}
              itemsPerPage={eventsPerPage}
              onPageChange={(pageNumber) => {
                setCurrentPage(pageNumber);
              }}
            />
          )}
        </>
      )}
    </div>
  );
};

export default CalendarSection;