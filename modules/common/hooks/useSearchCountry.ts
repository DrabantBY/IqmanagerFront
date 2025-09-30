import { ChangeEvent, FocusEvent, useMemo } from 'react';
import type { CommonType } from '@common/types';

import { useCallback, useId, useRef, useState } from 'react';

import { LocationService } from '@common/services';
import { debounce } from '@common/utils';

export const useSearchCountry = <T extends HTMLElement>(
  value: string,
  changeId: (id: number) => void,
) => {
  const anchorName = `--${useId()}`;
  const popoverRef = useRef<T | null>(null);
  const [currentValue, setCurrentValue] = useState<string>(value);
  const [popoverData, setPopoverData] = useState<CommonType.Country[]>([]);

  const fetchPopoverData = useMemo(
    () =>
      debounce(async (value: string) => {
        if (!value) {
          setPopoverData([]);
          popoverRef.current?.hidePopover();
          return;
        }

        const data = await LocationService.loadCountry(value);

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
      fetchPopoverData(e.target.value);
    },
    [fetchPopoverData],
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
    [popoverRef, changeId],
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
