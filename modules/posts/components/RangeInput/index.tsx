import { ChangeEvent, memo, useEffect, useRef, useState } from 'react';

import { formatNumber, formatTime } from '@common/utils';

import styles from './styles.module.scss';

type RangeInputPropsType = {
  min: number;
  max: number;
  step: number;
  nameMin: string;
  nameMax: string;
  currentMin?: number;
  currentMax?: number;
  timeFormat?: boolean;
};

// eslint-disable-next-line react/display-name
export const RangeInput = memo(
  ({
    min,
    max,
    step,
    nameMin,
    nameMax,
    currentMin = min,
    currentMax = max,
    timeFormat = false,
  }: RangeInputPropsType) => {
    const [minValue, setMinValue] = useState(currentMin);
    const [maxValue, setMaxValue] = useState(currentMax);

    const rangeRef = useRef<null | HTMLInputElement>(null);

    useEffect(() => {
      if (rangeRef.current) {
        const minRange = `${(Math.min(minValue, maxValue) / max) * 100}%`;
        const maxRange = `${(Math.max(minValue, maxValue) / max) * 100}%`;

        rangeRef.current.style.setProperty('--min-range', minRange);
        rangeRef.current.style.setProperty('--max-range', maxRange);
      }
    }, [minValue, maxValue, max]);

    const onInputMinValue = (e: ChangeEvent<HTMLInputElement>): void => {
      setMinValue(e.target.valueAsNumber);
    };

    const onInputMaxValue = (e: ChangeEvent<HTMLInputElement>): void => {
      setMaxValue(e.target.valueAsNumber);
    };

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
          onInput={onInputMinValue}
          min={min}
          max={max}
          step={step}
        />

        <input
          className={styles.rangeItem}
          name={nameMax}
          type="range"
          value={maxValue}
          onInput={onInputMaxValue}
          min={min}
          max={max}
          step={step}
        />
      </div>
    );
  },
);
