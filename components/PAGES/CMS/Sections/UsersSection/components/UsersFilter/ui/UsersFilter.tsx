import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredUsers,
  setIsUserFiltersApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterUserssMutation } from '../api/UsersFilterApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function UsersFilter({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterUserssMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isUserFiltersApplied = cmsState.isUserFiltersApplied;

  const filters = [
    {
      id: 1,
      name: 'agent',
      label: 'Агент',
      type: 'select',
      options: [
        { value: true, label: 'Да' },
        { value: false, label: 'Нет' },
      ],
    },
    { id: 2, name: 'city', label: 'Город', type: 'text' },
    { id: 5, name: 'region', label: 'Регион', type: 'text' },
    { id: 3, name: 'mail', label: 'Электронная почта', type: 'text' },
    { id: 4, name: 'name', label: 'Имя', type: 'text' },
  ];

  const [filterValues, setFilterValues] = useState({
    agent: '',
    city: '',
    mail: '',
    name: '',
    region: '',
  });

  const validationSchema = {
    agent: Yup.boolean(),
    city: Yup.string(),
    mail: Yup.string(),
    name: Yup.string(),
    region: Yup.string(),
  };

  const loadFilteredUsers = useCallback(
    async (filters) => {
      try {
        const filterParams = {
          ...filters,
          page,
          size: rowsPerPage,
        };
        const result = await triggerFilter(filterParams).unwrap();
        dispatch(setFilteredUsers(result));
        dispatch(setIsUserFiltersApplied(true));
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
    if (isUserFiltersApplied) {
      loadFilteredUsers(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    isUserFiltersApplied,
    filterValues,
    loadFilteredUsers,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredUsers(values);
  };

  const handleReset = () => {
    dispatch(setFilteredUsers(null));
    dispatch(setIsUserFiltersApplied(false));
    setFilterValues({
      agent: '',
      city: '',
      mail: '',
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
      openFlag={isUserFiltersApplied}
    />
  );
}

export default UsersFilter;
