import {
  MIN_PRICE,
  MAX_PRICE,
  STEP_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
} from '@common/const';

import { RangeInput } from '@posts/components';

import styles from './styles.module.scss';

export const PostsFilter = () => {
  return (
    <section className={styles.filterSection}>
      <h2 className={styles.filterTitle}>Фильтры</h2>

      <form className={styles.filterForm} name="posts-filter">
        <fieldset name="search">
          <input
            className={styles.filterSearch}
            type="text"
            placeholder="Найти"
          />
        </fieldset>

        <hr />

        <fieldset name="date">тут кастомный календарь</fieldset>

        <hr />

        <fieldset name="time">
          <legend className={styles.filterSubtitle}>Время</legend>

          <RangeInput
            min={MIN_TIME}
            max={MAX_TIME}
            step={STEP_TIME}
            nameMin="minTime"
            nameMax="maxTime"
            timeFormat
          />
        </fieldset>

        <hr />

        <fieldset name="price">
          <legend className={styles.filterSubtitle}>Стоимость</legend>

          <RangeInput
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={STEP_PRICE}
            nameMin="minPrice"
            nameMax="maxPrice"
          />
        </fieldset>

        <button className={styles.filterBtnSubmit} type="submit">
          показать
        </button>
      </form>
    </section>
  );
};
