import {
  MIN_PRICE,
  MAX_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
} from '@common/const';
import { SideMenuShell } from '@common/ui';

import { RangeInput, CalendarMonth, TextInput } from '@posts/components';
import { usePostsFilter } from '@posts/hooks';

import FilterSvg from 'public/assets/redesigned/categories/filter.svg';

import styles from './styles.module.scss';

type PostsFilterPropsType = {
  query: Record<string, string | string[] | undefined>;
  mobile?: boolean;
};

export const PostsFilter = ({
  query,
  mobile = false,
}: PostsFilterPropsType) => {
  const { formValue, setFormValue, submitFormValue } = usePostsFilter(query);

  if (mobile) {
    return (
      <SideMenuShell
        title="Фильтры"
        openBtn={(openMenu) => (
          <button
            className={styles.menuOpenBtn}
            type="button"
            onClick={openMenu}
          >
            <FilterSvg width={30} height={20} />
          </button>
        )}
      >
        {(closeMenu) => (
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

              {/*<RangeInput*/}
              {/*  min={MIN_PRICE}*/}
              {/*  max={MAX_PRICE}*/}
              {/*  step={STEP_PRICE}*/}
              {/*  nameMin="minPrice"*/}
              {/*  nameMax="maxPrice"*/}
              {/*  minValue={Number(formValue.min || MIN_PRICE)}*/}
              {/*  maxValue={Number(formValue.max || MAX_PRICE)}*/}
              {/*  onInput={setFormValue}*/}
              {/*/>*/}
            </fieldset>

            <button
              className={styles.filterBtnSubmit}
              type="submit"
              onClick={closeMenu}
            >
              показать
            </button>
          </form>
        )}
      </SideMenuShell>
    );
  }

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

          {/*<RangeInput*/}
          {/*  min={MIN_PRICE}*/}
          {/*  max={MAX_PRICE}*/}
          {/*  step={STEP_PRICE}*/}
          {/*  nameMin="minPrice"*/}
          {/*  nameMax="maxPrice"*/}
          {/*  minValue={Number(formValue.min || MIN_PRICE)}*/}
          {/*  maxValue={Number(formValue.max || MAX_PRICE)}*/}
          {/*  onInput={setFormValue}*/}
          {/*/>*/}
        </fieldset>

        <button className={styles.filterBtnSubmit} type="submit">
          показать
        </button>
      </form>
    </section>
  );
};
