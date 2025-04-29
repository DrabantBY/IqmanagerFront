import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDeviceDetect } from '../../../hooks/useDeviceDetect';

interface HoverIconProps {
  child: React.ReactNode;
  text?: string;
}

const HoverIcon: React.FC<HoverIconProps> = ({ child, text }) => {
  const popUpRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const isMobile = useDeviceDetect();
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  const uniqueId = useMemo(
    () => Math.random().toString(36).substring(2, 9),
    [],
  );

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ id: string }>;
      if (customEvent.detail.id !== uniqueId) {
        setIsTooltipVisible(false);
      }
    };

    document.addEventListener('hoverIconOpened', handler as EventListener);
    return () => {
      document.removeEventListener('hoverIconOpened', handler as EventListener);
    };
  }, [uniqueId]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!isTooltipVisible) {
      document.dispatchEvent(
        new CustomEvent('hoverIconOpened', { detail: { id: uniqueId } }),
      );
    }
    setIsTooltipVisible((prev) => !prev);
  };

  return (
    <div
      ref={buttonRef}
      onMouseMove={(e) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        setMouseCoords({
          x: e.clientX - rect.x,
          y: e.clientY - rect.y,
        });
      }}
      onClick={handleClick}
      className="w-fit h-fit group relative cursor-pointer"
    >
      {child}
      {text && (
        <div
          ref={popUpRef}
          style={
            isMobile
              ? {
                  right: 0,
                  bottom: 'calc(100% + 8px)',
                  transform: 'none',
                }
              : {
                  transform: `translate(${mouseCoords.x - 14}px, ${
                    mouseCoords.y -
                    32 -
                    (popUpRef.current ? popUpRef.current.clientHeight : 0)
                  }px)`,
                }
          }
          className={`
            w-full font-semibold min-w-[22ch] max-w-[22ch] text-center break-words 
            overflow-hidden h-auto whitespace-pre-wrap rounded text-white px-6 py-3 
            pointer-events-none animate-fadein absolute bg-blue-500 z-10
            ${
              isMobile
                ? isTooltipVisible
                  ? 'block'
                  : 'hidden'
                : 'hidden md:group-hover:block'
            }
          `}
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default HoverIcon;
