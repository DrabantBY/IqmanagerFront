import { useSelector } from 'react-redux';
import { AppState, useAppDispatch } from '../../../../../../store/store';
import FilterForm from '../../../Shared/FilterForm/ui/FilterForm';
import { useFilterRequestsMutation } from '../api/requestsApi';
import {
  setIsRequestsFiltersApplied,
  setFilteredRequests,
} from '../../../../../../store/CMS/cmsSlice';
import * as Yup from 'yup';
import { useCallback, useEffect, useState } from 'react';
import { addNotification } from '../../../../../../store/Notifications/notificationsSlice';

interface Props {
  page: number;
  rowsPerPage: number;
  phones?: string[];
}

function RequestsFilterForm({ page, rowsPerPage, phones }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterRequestsMutation();

  const isRequestsFiltersApplied = useSelector(
    (state: AppState) => state.CMS.isRequestsFiltersApplied,
  );

  const options = phones?.map((phone) => ({ value: phone, label: phone }));

  const filters = [
    { id: 1, name: 'name', label: 'Имя пользователя', type: 'text' },
    {
      id: 2,
      name: 'phone',
      label: 'Телефон пользователя',
      type: 'select',
      options: options,
    },
    { id: 3, name: 'dateOrderStart', label: 'Дата создания с:', type: 'date' },
    { id: 4, name: 'dateOrderEnd', label: 'Дата создания по:', type: 'date' },
  ];

  const [filterValues, setFilterValues] = useState({
    name: '',
    phone: '',
    dateOrderStart: '',
    dateOrderEnd: '',
  });

  const validationSchema = {
    name: Yup.string(),
    phone: Yup.string(),
    dateOrderStart: Yup.string(),
    dateOrderEnd: Yup.string(),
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
        dispatch(setFilteredRequests(result));
        dispatch(setIsRequestsFiltersApplied(true));
        setFilterValues(filters);
      } catch (err) {
        dispatch(
          addNotification({
            message: 'Не удалось отфильтровать заявки',
            styles: 'ERROR',
          }),
        );
      }
    },
    [dispatch, page, rowsPerPage, triggerFilter],
  );

  useEffect(() => {
    if (isRequestsFiltersApplied) {
      loadFilteredContracts(filterValues);
    }
  }, [
    page,
    rowsPerPage,
    isRequestsFiltersApplied,
    filterValues,
    loadFilteredContracts,
  ]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredContracts(values);
  };

  const handleReset = () => {
    dispatch(setFilteredRequests(null));
    dispatch(setIsRequestsFiltersApplied(false));
    setFilterValues({
      name: '',
      phone: '',
      dateOrderStart: '',
      dateOrderEnd: '',
    });
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isRequestsFiltersApplied}
    />
  );
}

export default RequestsFilterForm;
