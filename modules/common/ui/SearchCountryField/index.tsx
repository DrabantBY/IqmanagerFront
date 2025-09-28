import type { CSSProperties } from 'react';

import { memo } from 'react';

import { useSearchCountryField } from '@common/hooks';

import styles from './styles.module.scss';

type SearchCountryFieldProps = {
  name: string;
  value: string;
  placeholder?: string;
};

export const SearchCountryField = memo(
  ({ name, value, placeholder }: SearchCountryFieldProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      handleOnChange,
      handleOnBlur,
      handleOnClick,
    } = useSearchCountryField<HTMLUListElement>(value);

    return (
      <>
        <label className={styles.searchLabel}>
          <input
            type="search"
            name={name}
            className={styles.searchInput}
            style={{ anchorName } as CSSProperties}
            value={currentValue}
            placeholder={placeholder}
            onChange={handleOnChange}
            onBlur={handleOnBlur}
          />
        </label>

        <ul
          popover="manual"
          className={styles.searchPopoverList}
          style={{ positionAnchor: anchorName } as CSSProperties}
          ref={popoverRef}
        >
          {popoverData.map(({ id, country }) => (
            <li key={id}>
              <button
                className={styles.searchPopoverItem}
                type="button"
                onClick={() => handleOnClick(country)}
              >
                {country}
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  },
);
