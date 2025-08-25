import type { PostsType } from '@posts/types';

import { useRouter } from 'next/navigation';

import {
  MIN_PRICE,
  MAX_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
} from '@common/const';
import { SideMenuShell } from '@common/ui';

import { RangeInput, CalendarMonth, InputField } from '@posts/components';

import FilterSvg from 'public/assets/svg/filter.svg';

import styles from './styles.module.scss';
import { FormEvent } from 'react';

type PostsFilterProps = {
  initialValues: PostsType.QueryParams;
  mobile?: boolean;
};

export const PostsFilter = ({
  initialValues,
  mobile = false,
}: PostsFilterProps) => {
  const { push } = useRouter();

  const submitForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const searchParams = new URLSearchParams(initialValues);

    searchParams.set('p', '0');

    for (const [key, value] of formData.entries()) {
      if (value) {
        searchParams.set(key, value as string);
      } else {
        searchParams.delete(key);
      }
    }

    push(`/posts?${searchParams}`);
  };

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
          <form className={styles.filterForm} onSubmit={submitForm}>
            <fieldset>
              <InputField
                type="search"
                inputMode="search"
                name="search"
                placeholder="Найти"
                defaultValue={initialValues.search ?? ''}
              />
            </fieldset>

            <hr />

            <fieldset>
              <CalendarMonth
                header
                name="date"
                date={
                  initialValues.date ? new Date(initialValues.date) : new Date()
                }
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
                minValue={Number(initialValues.minTime ?? MIN_TIME)}
                maxValue={Number(initialValues.maxTime ?? MAX_TIME)}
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
                defaultValue={initialValues?.min}
              />

              <InputField
                type="number"
                inputMode="numeric"
                name="max"
                placeholder="До"
                min={MIN_PRICE}
                max={MAX_PRICE}
                defaultValue={initialValues?.max}
              />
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

      <form className={styles.filterForm} onSubmit={submitForm}>
        <fieldset>
          <InputField
            type="search"
            inputMode="search"
            name="search"
            placeholder="Найти"
          />
        </fieldset>

        <hr />

        <fieldset>
          <CalendarMonth
            header
            name="date"
            date={
              initialValues.date ? new Date(initialValues.date) : new Date()
            }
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
            minValue={Number(initialValues.minTime ?? MIN_TIME)}
            maxValue={Number(initialValues.maxTime ?? MAX_TIME)}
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
            defaultValue={initialValues?.min}
          />

          <InputField
            type="number"
            inputMode="numeric"
            name="max"
            placeholder="До"
            min={MIN_PRICE}
            max={MAX_PRICE}
            defaultValue={initialValues?.max}
          />
        </fieldset>

        <button className={styles.filterBtnSubmit} type="submit">
          показать
        </button>
      </form>
    </section>
  );
};
