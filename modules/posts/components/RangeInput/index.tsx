import type { ChangeEvent } from 'react';

import { memo, useEffect, useRef } from 'react';

import { formatNumber, formatTime } from '@common/utils';

import styles from './styles.module.scss';

type RangeInputPropsType = {
  min: number;
  max: number;
  step: number;
  nameMin: string;
  nameMax: string;
  onInput: (e: ChangeEvent<HTMLInputElement>) => void;
  minValue?: number;
  maxValue?: number;
  timeFormat?: boolean;
};

export const RangeInput = memo(
  ({
    min,
    max,
    step,
    nameMin,
    nameMax,
    onInput,
    minValue = min,
    maxValue = max,
    timeFormat = false,
  }: RangeInputPropsType) => {
    const rangeRef = useRef<null | HTMLInputElement>(null);

    useEffect(() => {
      if (rangeRef.current) {
        const minRange = `${(Math.min(minValue, maxValue) / max) * 100}%`;
        const maxRange = `${(Math.max(minValue, maxValue) / max) * 100}%`;

        rangeRef.current.style.setProperty('--min-range', minRange);
        rangeRef.current.style.setProperty('--max-range', maxRange);
      }
    }, [minValue, maxValue, max]);

    return (
      <div className={styles.rangeShell}>
        <span className={styles.rangeMinLabel}>
          {timeFormat
            ? formatTime(Math.min(minValue, maxValue))
            : formatNumber(Math.min(minValue, maxValue))}
        </span>
        <span className={styles.rangeMaxLabel}>
          {timeFormat
            ? formatTime(Math.max(minValue, maxValue))
            : formatNumber(Math.max(minValue, maxValue))}
        </span>

        <input
          ref={rangeRef}
          className={styles.rangeItem}
          name={nameMin}
          type="range"
          value={minValue}
          onInput={onInput}
          min={min}
          max={max}
          step={step}
        />

        <input
          className={styles.rangeItem}
          name={nameMax}
          type="range"
          value={maxValue}
          onInput={onInput}
          min={min}
          max={max}
          step={step}
        />
      </div>
    );
  },
);
