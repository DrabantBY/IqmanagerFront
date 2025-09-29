import type { PostsType } from '@posts/types';

import Form from 'next/form';

import { useRouter } from 'next/navigation';

import {
  MIN_PRICE,
  MAX_PRICE,
  MIN_TIME,
  MAX_TIME,
  STEP_TIME,
} from '@common/const';

import {
  Calendar,
  InputField,
  RangeInput,
  SearchCityField,
  SearchCountryField,
  SearchRegionField,
} from '@common/ui';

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
    push(path);
  };

  return (
    <Form className={styles.filterForm} action={action}>
      <InputField type="hidden" name="id" defaultValue={initialValues.id} />
      <InputField
        type="search"
        inputMode="search"
        name="search"
        placeholder="Найти"
        defaultValue={initialValues.search ?? ''}
      />

      {/*<hr />*/}

      {/*<SearchCountryField*/}
      {/*  name="c"*/}
      {/*  value={initialValues.c ?? ''}*/}
      {/*  placeholder="Страна"*/}
      {/*/>*/}
      {/*<SearchRegionField*/}
      {/*  name="r"*/}
      {/*  value={initialValues.r ?? ''}*/}
      {/*  countryId={21}*/}
      {/*  placeholder="Регион"*/}
      {/*/>*/}
      {/*<SearchCityField*/}
      {/*  name="city"*/}
      {/*  value={initialValues.city ?? ''}*/}
      {/*  regionId={193}*/}
      {/*  placeholder="Город"*/}
      {/*/>*/}

      <hr />

      <Calendar
        name="date"
        date={initialValues.date ? new Date(initialValues.date) : new Date()}
        header
      />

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
