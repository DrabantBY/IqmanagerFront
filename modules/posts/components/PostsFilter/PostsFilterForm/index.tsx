import type { PostsType } from '@posts/types';

import Form from 'next/form';

import { useRouter } from 'next/navigation';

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

import { Calendar, InputField, RangeInput, SearchLocation } from '@common/ui';
import { getCurrentMins } from '@common/utils';

import { postFilterAction } from './postFilterAction';

import styles from './styles.module.scss';

type PostsFilterFormProps = {
  initialValues: PostsType.QueryParams;
  onClick?: () => void;
};

export const PostsFilterForm = ({
  initialValues,
  onClick,
}: PostsFilterFormProps) => {
  const { push } = useRouter();

  const action = async (formData: FormData) => {
    const path = await postFilterAction(initialValues, formData);
    push(path, { scroll: false });
  };

  return (
    <Form
      className={styles.filterForm}
      action={action}
      onSubmit={(e) => {
        e.preventDefault();
        e.currentTarget.requestSubmit();
      }}
    >
      <InputField type="hidden" name="id" defaultValue={initialValues.id} />
      <InputField
        type="search"
        inputMode="search"
        name="search"
        placeholder="Найти"
        defaultValue={initialValues.search ?? ''}
      />

      <hr />

      <SearchLocation
        country={initialValues.c ?? COUNTRY}
        region={initialValues.r ?? REGION}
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
    </Form>
  );
};
