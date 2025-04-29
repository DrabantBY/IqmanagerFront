import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import Button from '@mui/material/Button';
import { FilterFormProps } from '../model/types';
import FilterPanel from './FilterPannel';
import SelectField from './SelectField';
import SelectCountryAndRegionField from './SelectCountryAndRegionField';
import FormicTextField from '../../Formic/FormicTextField';
import FormicDatePicker from '../../Formic/FormicDatePicker';

const FilterForm = ({
  filters,
  initialValues,
  validationSchema,
  onSubmit,
  onReset,
  openFlag,
}: FilterFormProps) => {
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const hasNonEmptyField = (values) => {
    return Object.values(values).some((value) => value !== '');
  };

  const hasCountryFilter = filters.some((filter) => filter.name === 'country');
  const hasRegionFilter = filters.some((filter) => filter.name === 'region');

  return (
    <FilterPanel open={open} onToggle={handleToggle}>
      <Formik
        initialValues={initialValues}
        validationSchema={Yup.object(validationSchema)}
        onSubmit={(values, { setSubmitting }) => {
          onSubmit(values);
          setSubmitting(false);
        }}
      >
        {({ values, handleChange, handleReset, isSubmitting, dirty }) => (
          <Form className="bg-white rounded-md flex flex-wrap gap-5 px-10 py-5 justify-center items-center text-sm">
            {filters.map((filter) => {
              if (
                (filter.name === 'country' && hasRegionFilter) ||
                (filter.name === 'region' && hasCountryFilter)
              ) {
                return null;
              }

              return (
                <div
                  key={filter.id}
                  className="border flex gap-3 justify-between items-center p-2"
                >
                  <label htmlFor={filter.name}>{filter.label}</label>
                  {filter.type === 'select' ? (
                    <SelectField
                      size="small"
                      id={filter.name}
                      name={filter.name}
                      options={filter.options}
                      label={filter.label}
                    />
                  ) : filter.type === 'text' || filter.type === 'number' ? (
                    <FormicTextField
                      size="small"
                      id={filter.name}
                      name={filter.name}
                    />
                  ) : filter.type === 'date' ? (
                    <FormicDatePicker
                      size="small"
                      id={filter.name}
                      name={filter.name}
                    />
                  ) : (
                    <Field
                      id={filter.name}
                      name={filter.name}
                      type={filter.type || 'text'}
                      as={filter.component || 'input'}
                      placeholder={filter.placeholder}
                      onChange={handleChange}
                    />
                  )}
                </div>
              );
            })}
            {hasCountryFilter && hasRegionFilter && (
              <SelectCountryAndRegionField
                countryFieldName="country"
                regionFieldName="region"
              />
            )}
            <div className="flex justify-between gap-5">
              <Button
                className="bg-slate-600"
                type="submit"
                variant="contained"
                disabled={!hasNonEmptyField(values) || !dirty || isSubmitting}
              >
                Применить фильтры
              </Button>
              <Button
                type="button"
                variant="outlined"
                disabled={!openFlag}
                onClick={() => {
                  handleReset();
                  onReset?.();
                }}
              >
                Очистить
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </FilterPanel>
  );
};

export default FilterForm;
