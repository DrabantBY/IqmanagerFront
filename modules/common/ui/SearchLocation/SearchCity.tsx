import type { CSSProperties } from 'react';

import { memo } from 'react';

import { useSearchCity } from '@common/hooks';

import styles from './styles.module.scss';

type SearchCityProps = {
  name: string;
  value: string;
  regionId: string | number;
  placeholder?: string;
};

export const SearchCity = memo(
  ({ name, value, regionId, placeholder }: SearchCityProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      handleOnChange,
      handleOnBlur,
      handleOnClick,
    } = useSearchCity<HTMLUListElement>(value, regionId);

    console.log('city');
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
