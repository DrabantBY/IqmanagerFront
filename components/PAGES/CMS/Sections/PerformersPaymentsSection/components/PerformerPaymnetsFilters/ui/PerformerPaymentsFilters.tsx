import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredPerformerPayments,
  setIsPerformerPaymentsFiltersApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterPerformerPaymentsMutation } from '../api/PerformerPaymentsFiltersApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function PerformerPaymentsFilter({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterPerformerPaymentsMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isPerformerPaymentsFiltersApplied =
    cmsState.isPerformerPaymentsFiltersApplied;

  const filters = [
    { id: 1, name: 'lastName', label: 'Фамилия', type: 'text' },
    { id: 2, name: 'name', label: 'Имя', type: 'text' },
    { id: 3, name: 'orderDate', label: 'Дата заказа', type: 'date' },
    { id: 4, name: 'orderId', label: 'Номер заказа', type: 'number' },
    { id: 5, name: 'postId', label: 'Номер объявления', type: 'number' },
  ];

  const [filterValues, setFilterValues] = useState({
    lastName: '',
    name: '',
    orderDate: '',
    orderId: '',
  });

  const validationSchema = {
    lastName: Yup.string(),
    name: Yup.string(),
    orderDate: Yup.string(),
    orderId: Yup.number(),
  };

  const loadFilteredPerformerPayments = useCallback(
    async (filters) => {
      try {
        const filterParams = {
          ...filters,
          page,
          size: rowsPerPage,
        };
        const result = await triggerFilter(filterParams).unwrap();
        dispatch(setFilteredPerformerPayments(result));
        dispatch(setIsPerformerPaymentsFiltersApplied(true));
      } catch (err) {
        dispatch(
          addNotification({
            message: 'Не удалось отфильтровать платежи',
            styles: 'ERROR',
          }),
        );
      }
    },
    [dispatch, page, rowsPerPage, triggerFilter],
  );

  useEffect(() => {
    if (isPerformerPaymentsFiltersApplied) {
      loadFilteredPerformerPayments(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    isPerformerPaymentsFiltersApplied,
    filterValues,
    loadFilteredPerformerPayments,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredPerformerPayments(values);
  };

  const handleReset = () => {
    dispatch(setFilteredPerformerPayments(null));
    dispatch(setIsPerformerPaymentsFiltersApplied(false));
    setFilterValues({
      lastName: '',
      name: '',
      orderDate: '',
      orderId: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isPerformerPaymentsFiltersApplied}
    />
  );
}

export default PerformerPaymentsFilter;
