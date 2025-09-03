import { Form, Formik, FormikBag, FormikValues } from 'formik';
import { useMemo, useState } from 'react';

import PerformerCalendar from '../../../../PAGES/Backoffice/Sections/CalendarSection/Components/Calendar/PerformerCalendar';
import { CalendarEventsGrid } from '../../../../PAGES/Backoffice/Sections/CalendarSection/Components/CalendarEventsGrid/CalendarEventsGrid';
import { PriceChange } from '../../../../PAGES/Backoffice/Sections/CalendarSection/Components/PriceChange/PriceChange';
import { TimeSelection } from '../../../../PAGES/Backoffice/Sections/CalendarSection/Components/TimeSelection/TimeSselection';
import { getSubmitData } from '../../../../PAGES/Backoffice/Sections/CalendarSection/model/utils/getSubmitForm';
import { validateNewEventTime } from '../../../../PAGES/Backoffice/Sections/CalendarSection/model/utils/validateNewEventTime';
import Button from '../../../../UI/Buttons/Button';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { LoaderSmall } from '../../../../UI/Loaders/LoaderSmall';
import ClientPagination from '../../../../UI/Pagination/ClientPagination';
import {
  useAddNewPostCalendarEventMutation,
  useGetPostCalendarQuery,
} from '../api/PostCalendarApi';

import { useShowAlert } from '@common/hooks';

interface Props {
  postId: number;
  setIsCalendarCreated: (v: boolean) => void;
}

const PostCalendar = ({ postId, setIsCalendarCreated }: Props) => {
  const now = new Date();
  const [eventsPerPage, _] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const showAlert = useShowAlert();
  const [sendNewEventData] = useAddNewPostCalendarEventMutation();
  const { events, totalEvents, refetch, isLoading, error } =
    useGetPostCalendarQuery(
      {
        postId: postId,
      },
      {
        selectFromResult: ({ data, isLoading, error }) => ({
          events: data?.calendar ?? [],
          totalEvents: data?.size ?? 0,
          isLoading,
          error,
        }),
        refetchOnMountOrArgChange: true,
        skip: !postId,
      },
    );

  const currentPageEvents = useMemo(() => {
    const startIndex = (currentPage - 1) * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;
    return events.slice(startIndex, endIndex);
  }, [events, eventsPerPage, currentPage]);

  if (isLoading) {
    return <LoaderSmall />;
  }

  if (error) {
    return (
      <ErrorContainer title="Произошла ошибка при загрузке календаря поста" />
    );
  }

  const onSubmit = async (
    values: FormikValues,
    //  eslint-disable-next-line @typescript-eslint/no-explicit-any
    actions: FormikBag<any, any>,
  ) => {
    const newEventData = await getSubmitData(values);
    if (!newEventData || !Array.isArray(newEventData)) {
      showAlert({
        message: 'Не удалось получить данные события',
        type: 'ERROR',
        delay: 8000,
      });

      return;
    }

    try {
      const { isValid, conflictMessage } = validateNewEventTime(
        newEventData,
        events,
      );

      if (!isValid) {
        console.error(conflictMessage);

        showAlert({
          message: conflictMessage ?? 'Ошибка',
          type: 'ERROR',
          delay: 8000,
        });

        return;
      }

      const newEventDataWithPostId = newEventData.map((event) => ({
        ...event,
        postId: postId,
      }));
      const res = await sendNewEventData({
        events: newEventDataWithPostId,
        postId,
      }).unwrap();
      if (res !== 'Successfully add new calendar event') {
        throw new Error('Не удалось добавить событие в календарь');
      } else {
        showAlert({
          message: 'Событие успешно добавлено в календарь',
          type: 'SUCCESS',
          delay: 8000,
        });
      }
      actions.resetForm();
      refetch();
    } catch (error) {
      showAlert({
        message: error.message,
        type: 'ERROR',
        delay: 8000,
      });

      refetch();
    }
  };

  return (
    <div className="w-full py-4 animate-fadein flex flex-col gap-y-5">
      <div className="flex justify-between w-full">
        <h2 className="boldText mb-4">Календарь для объявления</h2>
        <Button
          type="button"
          title="Перейти на следующий шаг"
          style="FANCY"
          onClick={() => {
            setIsCalendarCreated(true);
          }}
        />
      </div>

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
                <h2 className="boldText mb-3">Изменения по времени и ценам:</h2>
                <p className="smallText">
                  Для Вашего удобства Вы можете ограничить выходное время на
                  выбранную дату(ы). Также Вы можете внести изменения по цене
                  для Вашего Рабочего времени, на случай если Вы хотите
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
    </div>
  );
};

export default PostCalendar;
