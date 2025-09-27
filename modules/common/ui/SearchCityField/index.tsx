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
      handleOnInput,
      handleOnBlur,
      handleOnClick,
    } = useSearchCityField<HTMLUListElement>(regionId);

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
