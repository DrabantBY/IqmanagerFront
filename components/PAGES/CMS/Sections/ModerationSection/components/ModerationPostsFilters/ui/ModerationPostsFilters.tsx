import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  setFilteredPostsOnModeration,
  setIsPostsOnModerationFiltersApplied,
  setIsPostStatusUpdatedWithFiltersApplied,
} from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import FilterForm from '../../../../../Shared/FilterForm/ui/FilterForm';
import { useFilterPostsMutation } from '../api/ModerationPostsFiltersApi';

interface Props {
  page: number;
  rowsPerPage: number;
}

function ModerationPostsFilters({ page, rowsPerPage }: Props) {
  const dispatch = useAppDispatch();
  const [triggerFilter] = useFilterPostsMutation();

  const cmsState = useSelector((state: AppState) => state.CMS);
  const isPostsOnModerationFiltersApplied =
    cmsState.isPostsOnModerationFiltersApplied;
  const isPostStatusUpdatedWithFiltersApplied =
    cmsState.isPostStatusUpdatedWithFiltersApplied;

  const filters = [
    { id: 1, name: 'category', label: 'Категория', type: 'text' },
    {
      id: 2,
      name: 'contract',
      label: 'Наличие контракта',
      type: 'select',
      options: [
        { value: true, label: 'Да' },
        { value: false, label: 'Нет' },
      ],
    },
    { id: 3, name: 'country', label: 'Страна', type: 'text' },
    { id: 4, name: 'id', label: 'ID', type: 'number' },
    { id: 5, name: 'performer', label: 'Исполнитель', type: 'text' },
    { id: 6, name: 'region', label: 'Регион', type: 'text' },
    {
      id: 7,
      name: 'status',
      label: 'Статус',
      type: 'select',
      options: [
        { value: 'ON_MODERATION', label: 'На модерации' },
        { value: 'PUBLISHED', label: 'Опубликовано' },
        { value: 'DELETED', label: 'Удалено' },
        { value: 'HIDDEN', label: 'Скрыто' },
        { value: 'DENIED', label: 'Отклонено' },
      ],
    },
    {
      id: 8,
      name: 'blocked',
      label: 'Статус блокировки',
      type: 'select',
      options: [
        { value: true, label: 'Заблокирован' },
        { value: false, label: 'Не заблокирован' },
      ],
    },

    { id: 9, name: 'phone', label: 'Номер телефона', type: 'text' },
  ];

  const [filterValues, setFilterValues] = useState({
    category: '',
    contract: '',
    country: '',
    id: '',
    performer: '',
    region: '',
    status: '',
    blocked: '',
    phone: '',
  });

  const validationSchema = {
    category: Yup.string(),
    contract: Yup.boolean(),
    country: Yup.string(),
    id: Yup.number(),
    performer: Yup.string(),
    region: Yup.string(),
    status: Yup.string(),
    blocked: Yup.boolean(),
    phone: Yup.string(),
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
        dispatch(setFilteredPostsOnModeration(result));
        dispatch(setIsPostsOnModerationFiltersApplied(true));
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

  const handleReset = useCallback(() => {
    dispatch(setFilteredPostsOnModeration(null));
    dispatch(setIsPostsOnModerationFiltersApplied(false));
    dispatch(setIsPostStatusUpdatedWithFiltersApplied(false));
    setFilterValues({
      category: '',
      contract: '',
      country: '',
      id: '',
      performer: '',
      region: '',
      status: '',
      blocked: '',
      phone: '',
    });
  }, [dispatch, setFilterValues]);

  useEffect(() => {
    if (isPostStatusUpdatedWithFiltersApplied) {
      handleReset();
    }
  }, [isPostStatusUpdatedWithFiltersApplied, handleReset]);

  useEffect(() => {
    if (isPostsOnModerationFiltersApplied) {
      loadFilteredUsers(filterValues);
    }
  }, [page, rowsPerPage]);

  const handleSubmit = (values) => {
    setFilterValues(values);
    loadFilteredUsers(values);
  };

  return (
    <FilterForm
      filters={filters}
      initialValues={filterValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      onReset={handleReset}
      openFlag={isPostsOnModerationFiltersApplied}
    />
  );
}

export default ModerationPostsFilters;
