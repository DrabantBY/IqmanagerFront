import { useId, useRef, useState } from 'react';

export const useSearchFieldPopover = (value: string) => {
  const anchorName = `--${useId()}`;
  const popoverRef = useRef<HTMLUListElement | null>(null);
  const [currentValue, setCurrentValue] = useState(value);

  const [popoverData, setPopoverData] = useState([
    'aaaaaa',
    'bbbbbb',
    'cccccc',
    'dddddd',
  ]);

  return {
    anchorName,
    popoverRef,
    popoverData,
    currentValue,
    setCurrentValue,
    setPopoverData,
  };
};
