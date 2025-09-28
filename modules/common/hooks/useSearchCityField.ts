import type { ChangeEvent, FocusEvent } from 'react';
import type { CommonType } from '@common/types';

import { useCallback, useId, useRef, useState } from 'react';

import { LocationService } from '@common/services';

export const useSearchCityField = <T extends HTMLElement>(
  value: string,
  regionId: string | number,
) => {
  const anchorName = `--${useId()}`;
  const popoverRef = useRef<T | null>(null);
  const [currentValue, setCurrentValue] = useState<string>(value);
  const [popoverData, setPopoverData] = useState<CommonType.City[]>([]);

  const handleOnChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      setCurrentValue(e.target.value);

      if (!e.target.value) {
        setPopoverData([]);
        popoverRef.current?.hidePopover();
        return;
      }

      const data = await LocationService.loadCity(e.target.value, regionId);

      setPopoverData(data);

      if (data.length > 0) {
        popoverRef.current?.showPopover();
      } else {
        popoverRef.current?.hidePopover();
      }
    },
    [popoverRef, regionId],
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
    handleOnChange,
    handleOnBlur,
    handleOnClick,
  };
};
