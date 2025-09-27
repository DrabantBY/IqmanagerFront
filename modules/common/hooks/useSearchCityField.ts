import type { ChangeEvent, FocusEvent } from 'react';
import type { CommonType } from '@common/types';

import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { LocationService } from '@common/services';

export const useSearchCityField = <T extends HTMLElement>(
  regionId: string | number,
) => {
  const anchorName = `--${useId()}`;
  const popoverRef = useRef<T | null>(null);
  const [currentValue, setCurrentValue] = useState<string | null>(null);
  const [popoverData, setPopoverData] = useState<CommonType.City[]>([]);

  const isPopoverData = popoverData.some(({ city }) => city === currentValue);

  useEffect(() => {
    if (!popoverRef.current || currentValue === null || isPopoverData) return;

    if (!currentValue) {
      setPopoverData([]);
      popoverRef.current?.hidePopover();
      return;
    }

    LocationService.loadCity(currentValue, regionId)
      .then((data) => {
        setPopoverData(data);

        if (data.length > 0) {
          popoverRef.current?.showPopover();
        } else {
          popoverRef.current?.hidePopover();
        }
      })
      .catch(console.error);
  }, [currentValue, isPopoverData, popoverRef, regionId]);

  const handleOnInput = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setCurrentValue(e.target.value),
    [],
  );

  const handleOnBlur = useCallback(
    ({ relatedTarget }: FocusEvent<HTMLInputElement>) => {
      if (popoverRef.current?.contains(relatedTarget)) return;
      popoverRef.current?.hidePopover();
    },
    [popoverRef],
  );

  const handleOnClick = useCallback(
    (data: string) => {
      setCurrentValue(data);
      popoverRef.current?.hidePopover();
    },
    [popoverRef],
  );

  return {
    anchorName,
    popoverRef,
    popoverData,
    currentValue,
    handleOnInput,
    handleOnBlur,
    handleOnClick,
  };
};
