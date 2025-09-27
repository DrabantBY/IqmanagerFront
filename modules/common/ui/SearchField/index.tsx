import { memo, useId, useRef, useState } from 'react';

import styles from './styles.module.scss';
import { useSearchFieldPopover } from '@common/hooks';

type SelectFieldProps = {
  name: string;
  value: string;
  placeholder?: string;
};

export const SearchField = memo(
  ({ name, value, ...other }: SelectFieldProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      setCurrentValue,
      setPopoverData,
    } = useSearchFieldPopover(value);

    return (
      <>
        <label className={styles.searchLabel}>
          <input
            className={styles.searchInput}
            type="search"
            name={name}
            value={currentValue}
            {...other}
            onChange={(e) => setCurrentValue(e.target.value)}
            onFocus={() => popoverRef.current?.showPopover()}
            onBlur={({ relatedTarget }) => {
              if (popoverRef.current?.contains(relatedTarget)) return;
              popoverRef.current?.hidePopover();
            }}
            style={{ anchorName }}
          />
        </label>

        <ul
          className={styles.searchPopoverList}
          popover="manual"
          ref={popoverRef}
          style={{ positionAnchor: anchorName }}
        >
          {popoverData.map((item) => (
            <li key={item}>
              <button
                className={styles.searchPopoverItem}
                type="button"
                onClick={() => {
                  setCurrentValue(item);
                  popoverRef.current?.hidePopover();
                }}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  },
);
