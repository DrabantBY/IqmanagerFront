import type { CSSProperties } from 'react';

import { memo } from 'react';

import { useSearchCityField } from '@common/hooks';

import styles from './styles.module.scss';

type SearchCityFieldProps = {
  name: string;
  value: string;
  regionId: string | number;
  placeholder?: string;
};

export const SearchCityField = memo(
  ({ name, value, regionId, placeholder }: SearchCityFieldProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      handleOnChange,
      handleOnBlur,
      handleOnClick,
    } = useSearchCityField<HTMLUListElement>(value, regionId);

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
          {popoverData.map(({ id, city }) => (
            <li key={id}>
              <button
                className={styles.searchPopoverItem}
                type="button"
                onClick={() => handleOnClick(city)}
              >
                {city}
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  },
);
