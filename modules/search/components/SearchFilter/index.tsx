import type { SearchType } from '@search/types';

import { MIN_PRICE, MAX_PRICE } from '@common/const';
import { Calendar, InputField } from '@common/components';

import { useSearchFilter } from '@search/hooks';

import styles from './styles.module.scss';

type PostsFilterProps = {
  initialValues: SearchType.Params;
  onClick?: () => void;
};

export const SearchFilter = ({ initialValues, onClick }: PostsFilterProps) => {
  const submitForm = useSearchFilter();

  return (
    <form
      className={styles.searchForm}
      onSubmit={(e) => submitForm(e, initialValues)}
    >
      <Calendar
        name="date"
        date={
          initialValues.date ? new Date(Number(initialValues.date)) : new Date()
        }
        header
      />

      <hr />

      <fieldset name="price">
        <legend className={styles.searchSubtitle}>Стоимость</legend>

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
        className={styles.searchBtnSubmit}
        type="submit"
        onClick={onClick}
      >
        показать
      </button>
    </form>
  );
};
