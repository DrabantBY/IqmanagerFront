import type { CSSProperties } from 'react';

import { memo } from 'react';

import { useSearchRegion } from '@common/hooks';

import styles from './styles.module.scss';

type SearchRegionProps = {
  name: string;
  value: string;
  countryId: string | number;
  placeholder?: string;
  changeId: (id: number) => void;
};

export const SearchRegion = memo(
  ({ name, value, countryId, placeholder, changeId }: SearchRegionProps) => {
    const {
      anchorName,
      popoverRef,
      currentValue,
      popoverData,
      handleOnChange,
      handleOnBlur,
      handleOnClick,
    } = useSearchRegion<HTMLUListElement>(value, countryId, changeId);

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
                onClick={() => handleOnClick(id, region)}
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
