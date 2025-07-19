import {
  MIN_PRICE,
  MAX_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
} from '@common/const';

import { usePostsFilter } from '@posts/hooks';

import { RangeInput, CalendarMonth, TextInput } from '@posts/components';

import styles from './styles.module.scss';

type PostsFilterPropsType = {
  query: Record<string, string | string[] | undefined>;
};

export const PostsFilter = ({ query }: PostsFilterPropsType) => {
  const { formValue, setFormValue, submitFormValue } = usePostsFilter(query);

  return (
    <section className={styles.filterSection}>
      <h2 className={styles.filterTitle}>Фильтры</h2>

      <form className={styles.filterForm} onSubmit={submitFormValue}>
        <fieldset>
          <TextInput
            type="text"
            name="search"
            placeholder="Найти"
            value={formValue.search}
            onInput={setFormValue}
          />
        </fieldset>

        <hr />

        <fieldset>
          <CalendarMonth
            header
            name="date"
            date={formValue.date ? new Date(formValue.date) : new Date()}
            onChange={setFormValue}
          />
        </fieldset>

        <hr />

        <fieldset name="time">
          <legend className={styles.filterSubtitle}>Время</legend>

          <RangeInput
            min={MIN_TIME}
            max={MAX_TIME}
            step={STEP_TIME}
            nameMin="minTime"
            nameMax="maxTime"
            minValue={formValue.minTime as number}
            maxValue={formValue.maxTime as number}
            onInput={setFormValue}
            timeFormat
          />
        </fieldset>

        <hr />

        <fieldset name="price">
          <legend className={styles.filterSubtitle}>Стоимость</legend>

          <TextInput
            type="number"
            name="min"
            placeholder="От"
            value={formValue.min}
            onInput={setFormValue}
            min={MIN_PRICE}
            max={MAX_PRICE}
          />

          <TextInput
            type="number"
            name="max"
            placeholder="До"
            value={formValue.max}
            onInput={setFormValue}
            min={MIN_PRICE}
            max={MAX_PRICE}
          />
        </fieldset>

        <button className={styles.filterBtnSubmit} type="submit">
          показать
        </button>
      </form>
    </section>
  );
};
