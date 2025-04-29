import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredContracts,
  setIsContractFiltersApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterContractMutation } from '../api/ContractFilterFormApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function ContractsFilterForm({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterContractMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isContractFiltersApplied = cmsState.isContractFiltersApplied;

  const filters = [
    { id: 1, name: 'fullName', label: 'ФИО Исполнителя', type: 'text' },
    { id: 2, name: 'numberContract', label: 'Номер договора', type: 'text' },
    {
      id: 3,
      name: 'contractKind',
      label: 'Оформление',
      type: 'select',
      options: [
        { value: 'Онлайн', label: 'Онлайн' },
        { value: 'В офисе', label: 'В офисе' },
      ],
    },
    {
      id: 4,
      name: 'type',
      label: 'Статус',
      type: 'select',
      options: [
        { value: 'Оформлен', label: 'Оформлен' },
        { value: 'В процессе оформления', label: 'В процессе оформления' },
        { value: 'Отклонено', label: 'Отклонено' },
      ],
    },
    { id: 5, name: 'country', label: 'Страна', type: 'text' },
    { id: 6, name: 'region', label: 'Регион', type: 'text' },
  ];

  const [filterValues, setFilterValues] = useState({
    fullName: '',
    numberContract: '',
    contractKind: '',
    type: '',
    country: '',
    region: '',
  });

  const validationSchema = {
    fullName: Yup.string(),
    numberContract: Yup.string(),
    contractKind: Yup.string(),
    country: Yup.string(),
    region: Yup.string(),
  };

  const loadFilteredContracts = useCallback(
    async (filters) => {
      try {
        const filterParams = {
          ...filters,
          page,
          size: rowsPerPage,
        };
        const result = await triggerFilter(filterParams).unwrap();
        dispatch(setFilteredContracts(result));
        dispatch(setIsContractFiltersApplied(true));
        setFilterValues(filters);
      } catch (err) {
        dispatch(
          addNotification({
            message: 'Не удалось отфильтровать договоры',
            styles: 'ERROR',
          }),
        );
      }
    },
    [dispatch, page, rowsPerPage, triggerFilter],
  );

  useEffect(() => {
    if (isContractFiltersApplied) {
      loadFilteredContracts(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    isContractFiltersApplied,
    filterValues,
    loadFilteredContracts,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredContracts(values);
  };

  const handleReset = () => {
    dispatch(setFilteredContracts(null));
    dispatch(setIsContractFiltersApplied(false));
    setFilterValues({
      fullName: '',
      numberContract: '',
      contractKind: '',
      country: '',
      region: '',
      type: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isContractFiltersApplied}
    />
  );
}

export default ContractsFilterForm;
