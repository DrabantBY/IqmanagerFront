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
      handleOnInput,
      handleOnBlur,
      handleOnClick,
    } = useSearchRegionField<HTMLUListElement>(countryId);

    return (
      <>
        <label className={styles.searchLabel}>
          <input
            type="search"
            name={name}
            className={styles.searchInput}
            style={{ anchorName }}
            value={currentValue ?? value}
            placeholder={placeholder}
            onInput={handleOnInput}
            onBlur={handleOnBlur}
          />
        </label>

        <ul
          popover="manual"
          className={styles.searchPopoverList}
          style={{ positionAnchor: anchorName }}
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
