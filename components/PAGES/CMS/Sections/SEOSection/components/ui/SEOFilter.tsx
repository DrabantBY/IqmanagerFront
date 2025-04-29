import React, { useCallback, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import { AppState, useAppDispatch } from '../../../../../../../store/store';
import FilterForm from '../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterSeoPostMutation } from '../api/SEOTableApi';
import { addNotification } from '../../../../../../../store/Notifications/notificationsSlice';
import {
  setFilteredSEOPosts,
  setIsSEOFiltersApplied,
} from '../../../../../../../store/CMS/cmsSlice';

interface Props {
  page: number;
  rowsPerPage: number;
}

function SEOFilter({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterSeoPostMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isSEOFiltersApplied = cmsState.isSEOFiltersApplied;

  const filters = [
    { id: 1, name: 'country', label: 'Страна', type: 'text' },
    { id: 2, name: 'dateStart', label: 'Дата начала', type: 'date' },
    { id: 3, name: 'dateEnd', label: 'Дата окончания', type: 'date' },
    { id: 4, name: 'name', label: 'Название', type: 'text' },
    { id: 5, name: 'region', label: 'Регион', type: 'text' },
  ];

  const [filterValues, setFilterValues] = useState({
    country: '',
    dateEnd: '',
    dateStart: '',
    name: '',
    region: '',
  });

  const validationSchema = {
    country: Yup.string(),
    dateEnd: Yup.string(),
    dateStart: Yup.string(),
    name: Yup.string(),
    region: Yup.string(),
  };

  const loadFilteredSEO = useCallback(
    async (filters) => {
      try {
        const filterParams = {
          ...filters,
          page,
          size: rowsPerPage,
        };
        const result = await triggerFilter(filterParams).unwrap();
        dispatch(setFilteredSEOPosts(result));
        dispatch(setIsSEOFiltersApplied(true));
      } catch (err) {
        dispatch(
          addNotification({
            message: 'Не удалось отфильтровать посты',
            styles: 'ERROR',
          }),
        );
      }
    },
    [dispatch, page, rowsPerPage, triggerFilter],
  );

  useEffect(() => {
    if (isSEOFiltersApplied) {
      loadFilteredSEO(filterValues);
    }
  }, [page, rowsPerPage, isSEOFiltersApplied, loadFilteredSEO, filterValues]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredSEO(values);
  };

  const handleReset = () => {
    dispatch(setFilteredSEOPosts(null));
    dispatch(setIsSEOFiltersApplied(false));
    setFilterValues({
      country: '',
      dateEnd: '',
      dateStart: '',
      name: '',
      region: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isSEOFiltersApplied}
    />
  );
}

export default SEOFilter;
