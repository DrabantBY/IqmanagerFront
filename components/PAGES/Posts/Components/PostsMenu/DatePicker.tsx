import { CalendarIcon } from '@heroicons/react/outline';
import React from 'react';

function DatePicker({
  date,
  setDate,
}: {
  date: string | null;
  setDate: (date: string | null) => void;
}) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = event.target.value
      ? new Date(event.target.value).toISOString()
      : null;
    setDate(selectedDate);
  };

  return (
    <div className="md:w-[200px] sm:w-[180px] flex items-center justify-center gap-x-2 bg-white rounded-iqM py-2 px-6 min-h-[60px]">
      <div className="inputWrapper justify-normal">
        <span className="xl:text-lg md:text-base sm:text-[13px] font-bold text-iqPurple">
          Дата:
        </span>
        <input
          className="dateInput cursor-pointer"
          type="date"
          value={date ? date.split('T')[0] : ''}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

export default DatePicker;
