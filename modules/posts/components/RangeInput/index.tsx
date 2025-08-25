import type { ChangeEvent } from 'react';

import { memo, useEffect, useRef, useState } from 'react';

import { formatNumber, formatTime } from '@common/utils';

import styles from './styles.module.scss';

type RangeInputProps = {
  min: number;
  max: number;
  step: number;
  nameMin: string;
  nameMax: string;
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
    minValue = min,
    maxValue = max,
    timeFormat = false,
  }: RangeInputProps) => {
    const rangeRef = useRef<null | HTMLInputElement>(null);

    const [state, setState] = useState({
      [nameMin]: minValue,
      [nameMax]: maxValue,
    });

    const onInput = (e: ChangeEvent<HTMLInputElement>) => {
      setState((prevState) => ({
        ...prevState,
        [e.target.name]: e.target.valueAsNumber,
      }));
    };

    useEffect(() => {
      if (rangeRef.current) {
        const minRange = `${(Math.min(state[nameMin], state[nameMax]) / max) * 100}%`;
        const maxRange = `${(Math.max(state[nameMin], state[nameMax]) / max) * 100}%`;

        rangeRef.current.style.setProperty('--min-range', minRange);
        rangeRef.current.style.setProperty('--max-range', maxRange);
      }
    }, [state, nameMin, nameMax, max]);

    return (
      <div className={styles.rangeShell}>
        <span className={styles.rangeMinLabel}>
          {timeFormat
            ? formatTime(Math.min(state[nameMin], state[nameMax]))
            : formatNumber(Math.min(state[nameMin], state[nameMax]))}
        </span>
        <span className={styles.rangeMaxLabel}>
          {timeFormat
            ? formatTime(Math.max(state[nameMin], state[nameMax]))
            : formatNumber(Math.max(state[nameMin], state[nameMax]))}
        </span>

        <input
          ref={rangeRef}
          className={styles.rangeItem}
          name={nameMin}
          type="range"
          value={state[nameMin]}
          onInput={onInput}
          min={min}
          max={max}
          step={step}
        />

        <input
          className={styles.rangeItem}
          name={nameMax}
          type="range"
          value={state[nameMax]}
          onInput={onInput}
          min={min}
          max={max}
          step={step}
        />
      </div>
    );
  },
);
