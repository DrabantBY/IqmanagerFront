import {
  MIN_PRICE,
  MAX_PRICE,
  STEP_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
} from '@common/const';

import { RangeInput, CalendarMonth, TextInput } from '@posts/components';

import styles from './styles.module.scss';

export const PostsFilter = () => {
  return (
    <section className={styles.filterSection}>
      <h2 className={styles.filterTitle}>Фильтры</h2>

      <form className={styles.filterForm} name="posts-filter">
        <fieldset name="search">
          <TextInput type="text" name="postSearch" placeholder="Найти" />
        </fieldset>

        <hr />

        <fieldset name="date">
          <CalendarMonth header name="postDate" />
        </fieldset>

        <hr />

        <fieldset name="time">
          <legend className={styles.filterSubtitle}>Время</legend>

          <RangeInput
            min={MIN_TIME}
            max={MAX_TIME}
            step={STEP_TIME}
            nameMin="postMinTime"
            nameMax="postMaxTime"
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
            nameMin="postMinPrice"
            nameMax="postMaxPrice"
          />
        </fieldset>

        <button className={styles.filterBtnSubmit} type="submit">
          показать
        </button>
      </form>
    </section>
  );
};
