import type { ChangeEvent, FocusEvent } from 'react';
import type { CommonType } from '@common/types';

import { useCallback, useId, useRef, useState } from 'react';

import { LocationService } from '@common/services';

export const useSearchRegionField = <T extends HTMLElement>(
  value: string,
  countryId: string | number,
) => {
  const anchorName = `--${useId()}`;
  const popoverRef = useRef<T | null>(null);
  const [currentValue, setCurrentValue] = useState<string>(value);
  const [popoverData, setPopoverData] = useState<CommonType.Region[]>([]);

  const handleOnChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      setCurrentValue(e.target.value);

      if (!e.target.value) {
        setPopoverData([]);
        popoverRef.current?.hidePopover();
        return;
      }

      const data = await LocationService.loadRegion(e.target.value, countryId);

      setPopoverData(data);
      if (data.length > 0) {
        popoverRef.current?.showPopover();
      } else {
        popoverRef.current?.hidePopover();
      }
    },
    [popoverRef, countryId],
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
