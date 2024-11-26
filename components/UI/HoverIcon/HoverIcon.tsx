import React, { useRef, useState } from 'react';

const HoverIcon = ({
  child, // icon
  text, // text that will be shown as a popup on hover
}: {
  child: React.ReactNode;
  text?: string;
}) => {
  const popUpRef = useRef<HTMLDivElement>(null);

  const buttonRef = useRef<HTMLDivElement>(null);
  const [mouseCoords, setMouseCoords] = useState({
    x: 0,
    y: 0,
  });

  return (
    <>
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
        className="w-fit h-fit group relative"
      >
        {child}
        {text && (
          <div
            ref={popUpRef}
            style={{
              transform: `translate(${mouseCoords.x - 14}px, ${
                mouseCoords.y -
                32 -
                (popUpRef.current ? popUpRef.current.clientHeight : 0)
              }px)`,
            }}
            className="hidden w-full font-semibold min-w-[22ch] max-w-[22ch] text-center break-words overflow-hidden h-auto whitespace-pre-wrap rounded text-white px-6 py-3 pointer-events-none animate-fadein  absolute bg-blue-500  group-hover:md:block z-10"
          >
            {text}
          </div>
        )}
      </div>
    </>
  );
};

export default HoverIcon;
