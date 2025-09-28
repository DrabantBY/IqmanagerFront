import type { CSSProperties } from 'react';

import { memo } from 'react';

import { useSearchRegionField } from '@common/hooks';

import styles from './styles.module.scss';

type SearchRegionFieldProps = {
  name: string;
  value: string;
  countryId: string | number;
  placeholder?: string;
};

export const SearchRegionField = memo(
  ({ name, value, countryId, placeholder }: SearchRegionFieldProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      handleOnChange,
      handleOnBlur,
      handleOnClick,
    } = useSearchRegionField<HTMLUListElement>(value, countryId);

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
          {popoverData.map(({ id, region }) => (
            <li key={id}>
              <button
                className={styles.searchPopoverItem}
                type="button"
                onClick={() => handleOnClick(region)}
              >
                {region}
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  },
);
