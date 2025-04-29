import React, { useCallback, useEffect, useState } from 'react';
import {  useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredOrders,
  setIsOrdersFiltersApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterOrdersMutation } from '../api/OrdersFilterApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function OrdersFilter({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterOrdersMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isOrdersFiltersApplied = cmsState.isOrdersFiltersApplied;

  const filters = [
    { id: 1, name: 'dateOrder', label: 'Дата заказа', type: 'date' },
    { id: 2, name: 'eventTitle', label: 'Название события', type: 'text' },
    { id: 3, name: 'id', label: 'Номер', type: 'number' },
    {
      id: 4,
      name: 'statusOrder',
      label: 'Статус',
      type: 'select',
      options: [
        { value: 'WAITING_PERFORMER', label: 'Ожидание ответа исполнителя' },
        { value: 'WAITING_PAYMENT', label: 'Ожидание оплаты' },
        { value: 'ADVANCE_PAID', label: 'Внесен аванс, ожидает полной оплаты' },
        {
          value: 'WAITING_EXECUTION',
          label: 'Ожидает исполнения, заказ полностью оплачен',
        },
        { value: 'EXECUTED', label: 'Исполнено' },
        { value: 'EXECUTED_REVIEWED', label: 'Исполнено просмотрено' },
        {
          value: 'CANCELLED_ADVANCE_OVERDUE',
          label: 'Просрочена оплата после внесения аванса',
        },
        {
          value: 'CANCELLED_NOT_PAID',
          label: 'Не внесен аванс или полная стоимость',
        },
        { value: 'CANCELLED_BY_PERFORMER', label: 'Отказано исполнителем' },
        {
          value: 'REFUND_REQUESTED',
          label: 'Подана заявка на возврат средств',
        },
      ],
    },
  ];

  const [filterValues, setFilterValues] = useState({
    dateOrder: '',
    eventTitle: '',
    id: '',
    statusOrder: '',
  });

  const validationSchema = {
    dateOrder: Yup.string(),
    eventTitle: Yup.string(),
    statusOrder: Yup.string(),
    id: Yup.number(),
  };

  const loadFilteredOrders = useCallback(
    async (filters) => {
      try {
        const filterParams = {
          ...filters,
          page,
          size: rowsPerPage,
        };
        const result = await triggerFilter(filterParams).unwrap();
        dispatch(setFilteredOrders(result));
        dispatch(setIsOrdersFiltersApplied(true));
      } catch (err) {
        dispatch(
          addNotification({
            message: 'Не удалось отфильтровать заказы',
            styles: 'ERROR',
          }),
        );
      }
    },
    [dispatch, page, rowsPerPage, triggerFilter],
  );

  useEffect(() => {
    if (isOrdersFiltersApplied) {
      loadFilteredOrders(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    isOrdersFiltersApplied,
    filterValues,
    loadFilteredOrders,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredOrders(values);
  };

  const handleReset = () => {
    dispatch(setFilteredOrders(null));
    dispatch(setIsOrdersFiltersApplied(false));
    setFilterValues({
      dateOrder: '',
      eventTitle: '',
      id: '',
      statusOrder: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isOrdersFiltersApplied}
    />
  );
}

export default OrdersFilter;
