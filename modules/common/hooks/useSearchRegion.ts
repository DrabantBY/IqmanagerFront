import type { ChangeEvent, FocusEvent } from 'react';
import type { CommonType } from '@common/types';

import { useCallback, useId, useRef, useState, useMemo } from 'react';

import { LocationService } from '@common/services';

import { debounce } from '@common/utils';

export const useSearchRegion = <T extends HTMLElement>(
  value: string,
  countryId: string | number,
  changeId: (id: number) => void,
) => {
  const anchorName = `--${useId()}`;
  const popoverRef = useRef<T | null>(null);
  const [currentValue, setCurrentValue] = useState<string>(value);
  const [popoverData, setPopoverData] = useState<CommonType.Region[]>([]);

  const fetchPopoverData = useMemo(
    () =>
      debounce(async (value: string, id: string | number) => {
        if (!value) {
          setPopoverData([]);
          popoverRef.current?.hidePopover();
          return;
        }

        const data = await LocationService.loadRegion(value, id);

        setPopoverData(data);
        if (data.length > 0) {
          popoverRef.current?.showPopover();
        } else {
          popoverRef.current?.hidePopover();
        }
      }),
    [debounce, popoverRef],
  );

  const handleOnChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setCurrentValue(e.target.value);
      fetchPopoverData(e.target.value, countryId);
    },
    [fetchPopoverData, countryId],
  );

  const handleOnBlur = useCallback(
    ({ relatedTarget }: FocusEvent<HTMLInputElement>) => {
      if (popoverRef.current?.contains(relatedTarget)) return;
      popoverRef.current?.hidePopover();
    },
    [popoverRef],
  );

  const handleOnClick = useCallback(
    (id: number, data: string) => {
      setCurrentValue(data);
      changeId(id);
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
