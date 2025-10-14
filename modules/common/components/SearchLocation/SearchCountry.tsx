import type { CSSProperties } from 'react';

import { memo } from 'react';

import { useSearchCountry } from '@common/hooks';

import styles from './styles.module.scss';

type SearchCountryProps = {
  name: string;
  value: string;
  placeholder?: string;
  changeId: (id: number) => void;
};

export const SearchCountry = memo(
  ({ name, value, placeholder, changeId }: SearchCountryProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      handleOnChange,
      handleOnBlur,
      handleOnClick,
    } = useSearchCountry<HTMLUListElement>(value, changeId);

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
                onClick={() => handleOnClick(id, country)}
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
