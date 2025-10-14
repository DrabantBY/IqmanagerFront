import type { PostsType } from '@posts/types';

import {
  MIN_PRICE,
  MAX_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
  COUNTRY,
  REGION,
  CITY,
} from '@common/const';
import {
  Calendar,
  InputField,
  RangeInput,
  SearchLocation,
} from '@common/components';
import { usePostFilters } from '@posts/hooks';
import { getCurrentMins } from '@common/utils';

import styles from './styles.module.scss';

type PostsFilterProps = {
  initialValues: PostsType.QueryParams;
  onClick?: () => void;
};

export const PostsFilter = ({ initialValues, onClick }: PostsFilterProps) => {
  const submitForm = usePostFilters();

  return (
    <form
      className={styles.filterForm}
      onSubmit={(e) => submitForm(e, initialValues)}
    >
      <SearchLocation
        country={initialValues.country ?? COUNTRY}
        region={initialValues.region ?? REGION}
        city={initialValues.city ?? CITY}
      />

      <hr />

      <Calendar
        name="date"
        date={
          initialValues.startDate
            ? new Date(Number(initialValues.startDate))
            : new Date()
        }
        header
      />

      <hr />

      <fieldset name="time">
        <legend className={styles.filterSubtitle}>Время</legend>

        <RangeInput
          min={MIN_TIME}
          max={MAX_TIME}
          step={STEP_TIME}
          nameMin="startDate"
          nameMax="endDate"
          minValue={getCurrentMins(initialValues.startDate)}
          maxValue={getCurrentMins(initialValues.endDate)}
          timeFormat
        />
      </fieldset>

      <hr />

      <fieldset name="price">
        <legend className={styles.filterSubtitle}>Стоимость</legend>

        <InputField
          type="number"
          inputMode="numeric"
          name="min"
          placeholder="От"
          min={MIN_PRICE}
          max={MAX_PRICE}
          defaultValue={initialValues.min}
        />

        <InputField
          type="number"
          inputMode="numeric"
          name="max"
          placeholder="До"
          min={MIN_PRICE}
          max={MAX_PRICE}
          defaultValue={initialValues.max}
        />
      </fieldset>

      <button
        className={styles.filterBtnSubmit}
        type="submit"
        onClick={onClick}
      >
        показать
      </button>
    </form>
  );
};
