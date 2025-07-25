import React, { useRef } from 'react';

const IntervalStartIndicator = ({ text }: { text: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      style={{
        transform: `translateY(-${
          (ref.current ? ref.current.getBoundingClientRect().height : 0) + 8
        }px)`,
      }}
      className="absolute p-4 top-0 animate-fadein rounded w-auto min-w-[180px] left-0  bg-iqGradient z-10 text-white"
    >
      {`Выберите время окончания\n${text}`}
    </div>
  );
};

export default IntervalStartIndicator;
