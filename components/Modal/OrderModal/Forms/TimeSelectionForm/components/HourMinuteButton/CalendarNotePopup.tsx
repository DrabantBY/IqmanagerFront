import React, { useRef } from 'react';
import { TimeIntervalType } from '../../TimeSelectionForm';

const CalendarNotePopup = ({
  index,
  mouseCoords,
  // interval,
  text,
}: {
  index: number;
  mouseCoords: {
    x: number;
    y: number;
  };
  interval: TimeIntervalType;
  text: string;
}) => {
  const popUpRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={popUpRef}
      style={{
        transform: `translate(${
          mouseCoords.x - (index % 4 === 0 || (index - 1) % 4 === 0 ? 14 : 196)
        }px, ${
          mouseCoords.y -
          18 -
          (popUpRef.current ? popUpRef.current.clientHeight : 0)
        }px)`,
      }}
      className="w-full font-semibold min-w-[22ch] max-w-[22ch] text-left break-words overflow-hidden h-auto whitespace-pre-wrap rounded text-white px-6 py-3 pointer-events-none animate-fadein  absolute bg-blue-500 hidden group-hover:block z-10"
    >
      {text}
    </div>
  );
};

export default CalendarNotePopup;
