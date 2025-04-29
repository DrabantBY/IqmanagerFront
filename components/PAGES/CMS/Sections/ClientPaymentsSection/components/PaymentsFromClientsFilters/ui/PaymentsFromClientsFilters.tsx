import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredPaymentsFromClient,
  setIsPaymentsFromClientFilteresApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterPaymentsFromClientsMutation } from '../api/PaymentsFromClientsFiltersApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function PaymentsFromClientsFilters({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterPaymentsFromClientsMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isPaymentsFromClientFilteresApplied =
    cmsState.isPaymentsFromClientFilteresApplied;

  const filters = [
    { id: 1, name: 'orderId', label: 'Номер заказа', type: 'number' },
    { id: 2, name: 'postId', label: 'Номер объявления', type: 'number' },
    { id: 3, name: 'orderName', label: 'Наименование заказа', type: 'text' },
    {
      id: 4,
      name: 'fullNameClient',
      label: 'Полное имя заказчика',
      type: 'text',
    },
    { id: 5, name: 'emailClient', label: 'Email заказчика', type: 'text' },
    { id: 6, name: 'payDate', label: 'Дата оплаты', type: 'date' },
    { id: 7, name: 'price', label: 'Сумма', type: 'number' },
    { id: 8, name: 'paymentMethod', label: 'Способ платежа', type: 'text' },
    { id: 9, name: 'documentNumber', label: 'Номер документа', type: 'text' },
    { id: 10, name: 'paymentNumber', label: 'Номер платежа', type: 'text' },
    { id: 11, name: 'paymentStatus', label: 'Статус оплаты', type: 'text' },
  ];

  const [filterValues, setFilterValues] = useState({
    documentNumber: '',
    emailClient: '',
    fullNameClient: '',
    orderId: '',
    orderName: '',
    payDate: '',
    paymentMethod: '',
    paymentNumber: '',
    paymentStatus: '',
    price: '',
  });

  const validationSchema = {
    documentNumber: Yup.string(),
    emailClient: Yup.string(),
    fullNameClient: Yup.string(),
    orderId: Yup.number(),
    orderName: Yup.string(),
    payDate: Yup.string(),
    paymentMethod: Yup.string(),
    paymentNumber: Yup.string(),
    paymentStatus: Yup.string(),
    price: Yup.number(),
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
        dispatch(setFilteredPaymentsFromClient(result));
        dispatch(setIsPaymentsFromClientFilteresApplied(true));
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
    if (isPaymentsFromClientFilteresApplied) {
      loadFilteredPerformerPayments(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    filterValues,
    isPaymentsFromClientFilteresApplied,
    loadFilteredPerformerPayments,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredPerformerPayments(values);
  };

  const handleReset = () => {
    dispatch(setFilteredPaymentsFromClient(null));
    dispatch(setIsPaymentsFromClientFilteresApplied(false));
    setFilterValues({
      documentNumber: '',
      emailClient: '',
      fullNameClient: '',
      orderId: '',
      orderName: '',
      payDate: '',
      paymentMethod: '',
      paymentNumber: '',
      paymentStatus: '',
      price: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isPaymentsFromClientFilteresApplied}
    />
  );
}

export default PaymentsFromClientsFilters;
