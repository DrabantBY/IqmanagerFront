import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredPerformers,
  setIsPerformerFiltersApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterPerformersMutation } from '../api/PerformerFilterApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function PerformerFilter({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterPerformersMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isPerformerFiltersApplied = cmsState.isPerformerFiltersApplied;

  const filters = [
    { id: 1, name: 'lastName', label: 'Фамилия Исполнителя', type: 'text' },
    { id: 2, name: 'name', label: 'Имя Исполнителя', type: 'text' },
    { id: 3, name: 'phone', label: 'Номер телефона', type: 'text' },
  ];

  const [filterValues, setFilterValues] = useState({
    lastName: '',
    name: '',
    phone: '',
  });

  const validationSchema = {
    lastName: Yup.string(),
    name: Yup.string(),
    phone: Yup.string(),
  };

  const loadFilteredPerformers = useCallback(
    async (filters) => {
      try {
        const filterParams = {
          ...filters,
          page,
          size: rowsPerPage,
        };
        const result = await triggerFilter(filterParams).unwrap();
        dispatch(setFilteredPerformers(result));
        dispatch(setIsPerformerFiltersApplied(true));
      } catch (err) {
        dispatch(
          addNotification({
            message: 'Не удалось отфильтровать исполнителей',
            styles: 'ERROR',
          }),
        );
      }
    },
    [dispatch, page, rowsPerPage, triggerFilter],
  );

  useEffect(() => {
    if (isPerformerFiltersApplied) {
      loadFilteredPerformers(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    isPerformerFiltersApplied,
    filterValues,
    loadFilteredPerformers,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredPerformers(values);
  };

  const handleReset = () => {
    dispatch(setFilteredPerformers(null));
    dispatch(setIsPerformerFiltersApplied(false));
    setFilterValues({
      lastName: '',
      name: '',
      phone: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isPerformerFiltersApplied}
    />
  );
}

export default PerformerFilter;
