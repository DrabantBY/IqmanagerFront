import { XIcon } from '@heroicons/react/outline';
import { TrendingDownIcon, TrendingUpIcon } from '@heroicons/react/solid';
import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../store/store';
import { ButtonStatusType, CalendarStatusEnum } from '../../TimeSelectionForm';

const CalendarNoteIndicator = ({ status }: { status: ButtonStatusType[] }) => {
  const header = useSelector((state: AppState) => state.header);
  const isAgent = header.data.agent;
  const allStatuses = status.map((item) => item.status);
  const busyStatuses = [
    CalendarStatusEnum.BUSY,
    CalendarStatusEnum.DAY_OFF,
    CalendarStatusEnum.NOT_FULLY_OCCUPIED,
  ];
  const getStatus = (() => {
    // if (allStatuses.includes(CalendarStatusEnum.BUSY)) {
    //   return CalendarStatusEnum.BUSY;
    // }
    if (busyStatuses.some((status) => allStatuses.includes(status))) {
      return CalendarStatusEnum.BUSY;
    }
    if (
      allStatuses.includes(CalendarStatusEnum.PRICE_DOWN_FOR_AGENT) &&
      isAgent
    ) {
      return CalendarStatusEnum.PRICE_DOWN_FOR_AGENT;
    }
    if (allStatuses.length > 0) {
      return status[0].status;
    }
  })();

  const baseStyle =
    'absolute h-5 w-5 md:h-6 md:w-6 p-1 -top-2 -right-2 rounded-full';
  return (
    <>
      {getStatus === CalendarStatusEnum.BUSY && (
        <XIcon className={`${baseStyle} shrink-0 bg-red-500 text-white`} />
      )}
      {getStatus === CalendarStatusEnum.PRICE_UP && (
        <TrendingUpIcon
          className={`${baseStyle} shrink-0 text-white bg-blue-500`}
        />
      )}
      {(getStatus === CalendarStatusEnum.PRICE_DOWN ||
        getStatus === CalendarStatusEnum.PRICE_DOWN_FOR_AGENT) && (
        <TrendingDownIcon
          className={`${baseStyle} shrink-0 text-white bg-green-500`}
        />
      )}
    </>
  );
};

export default CalendarNoteIndicator;
