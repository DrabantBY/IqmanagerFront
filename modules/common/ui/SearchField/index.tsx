import { memo, useId, useRef, useState } from 'react';

import styles from './styles.module.scss';

type SelectFieldProps = {
  name: string;
  value: string;
  placeholder?: string;
};

export const SearchField = memo(
  ({ name, value, ...other }: SelectFieldProps) => {
    const id = useId();
    const popoverRef = useRef<HTMLUListElement>(null);
    const [currentValue, setCurrentValue] = useState(value);
    const [popoverData, setPopoverData] = useState([
      'aaaaaa',
      'bbbbbb',
      'cccccc',
      'dddddd',
    ]);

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
            style={{ anchorName: `--${name}` }}
          />
        </label>

        <ul
          className={styles.searchPopoverList}
          popover="manual"
          id={id}
          ref={popoverRef}
          style={{ positionAnchor: `--${name}` }}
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
