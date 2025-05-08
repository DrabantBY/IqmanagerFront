import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import React, { useMemo, useState } from 'react';
import { Box, Button } from '@mui/material';
import FormicTextField from '../../../../Shared/Formic/FormicTextField';
import FormicInputImage from '../../../../Shared/Formic/FormicInputImage';
import FormikCheckBoxField from '../../../../Shared/Formic/FormikCheckboxField';
import {
  useDeleteCategoryMutation,
  useGetAllCmsCategoriesQuery,
  useGetNotFinalsCategoryQuery,
  useGetTemplatesQuery,
  useSetCategoryRelationShipMutation,
  useUpdateCategoryImageMutation,
  useUpdateCategoryMutation,
  useUpdateTemplateInCategoryMutation,
} from '../../api/cmsCategoriesApi';
import FormikSelectField from '../../../../Shared/Formic/FormikSelectField';
import { addNotification } from '../../../../../../../store/Notifications/notificationsSlice';
import { LoaderSmall } from '../../../../../../UI/Loaders/LoaderSmall';
import { ADMIN_SERVER_BASE } from '../../../../../../../consts/url';
import { Category } from '../../model/types/Category';
import { useAppDispatch } from '../../../../../../../store/store';
import FormicNumberField from 'components/PAGES/CMS/Shared/Formic/FormicNumberField';

interface SelectedCategoryFormProps {
  category: Category;
  onSelectCategory: (category: Category) => void;
  setSelectedCategory: (arg: null | Category) => void;
}

const CategoryValidationSchema = Yup.object().shape({
  categoryNames: Yup.string().required('Обязательное поле'),
  hidden: Yup.boolean(),
  itsEnd: Yup.boolean(),
  template: Yup.number().nullable(),
  title: Yup.string().nullable(),

});

const SelectedCategoryForm = (props: SelectedCategoryFormProps) => {
  const { category, setSelectedCategory } = props;
  const [isPreview, setIsPreview] = useState(false);
  const [resetPreview, setResetPreview] = useState(false);

  const { data: templates, isLoading: isLoadingTemplates } =
    useGetTemplatesQuery();
  // const { data: categories, refetch } = useGetAllCmsCategoriesQuery({
  //   parentId: 0,
  // });

  const { data: notFinalCategories, refetch } = useGetNotFinalsCategoryQuery();

  const [updateCategory] = useUpdateCategoryMutation();
  const [updateCategoryImage] = useUpdateCategoryImageMutation();
  const [updateTemplateInCategory] = useUpdateTemplateInCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [setCategoryRelationShip] = useSetCategoryRelationShipMutation();
  const dispatch = useAppDispatch();

  const parentCategoryOptions = useMemo(() => {
    if (!notFinalCategories) return [];

    const uniqueCategories = new Map();
    notFinalCategories
      .flatMap((categoryGroup) => categoryGroup)
      .forEach((category) => {
        if (!uniqueCategories.has(category.id)) {
          uniqueCategories.set(category.id, {
            value: category.id,
            label: category.categoryNames,
          });
        }
      });

    return Array.from(uniqueCategories.values()).filter(
      (category) => category.label !== 'root',
    );
  }, [notFinalCategories]);

  const selectedTemplate = useMemo(() => {
    return (
      templates?.find((template) => template.label === category?.template) ||
      null
    );
  }, [templates, category]);

  const handleResetPreview = (arg) => {
    setResetPreview(false);
    setIsPreview(arg);
  };
  const initialValues = useMemo(
    () => ({
      categoryNames: category?.categoryNames || '',
      hidden: category?.hidden || false,
      itsEnd: category?.itsEnd || false,
      image: category?.image || null,
      template: selectedTemplate?.value || null,
      id: category?.id || 0,
      idParent: category?.idParent || 0,
      blurImage: category?.blurImage || null,
      history: category?.history || null,
      isChild: category?.idParent > 0 || false,
      serialNumber: category?.serialNumber ?? 0,
      title: category?.title ?? '',
    }),
    [category, selectedTemplate],
  );

  if (isLoadingTemplates) return <LoaderSmall />;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (values: any) => {
    const { isChild, idParent, image, template, ...filteredValues } = values;
    const idCategoryDataChanged =
      values.categoryNames !== initialValues.categoryNames ||
      values.hidden !== initialValues.hidden ||
      values.itsEnd !== initialValues.itsEnd ||
      values.serialNumber !== initialValues.serialNumber ||
      values.title !== initialValues.title;

    const isImageChanged = typeof image !== 'string';
    const isTemplateChanged = template !== initialValues.template;
    const isParantIdChanged = idParent !== initialValues.idParent;
    let templateRes;
    let res;
    let parentRes;

    try {
      if (idCategoryDataChanged) {
        await updateCategory(filteredValues);
        console.log('filteredValues', filteredValues);
      }

      if (isTemplateChanged) {
        if (values.itsEnd && values.template) {
          templateRes = await updateTemplateInCategory({
            categoryId: values.id,
            templateId: values.template,
          }).unwrap();
        }
      }

      if (isImageChanged) {
        const formData = new FormData();
        formData.append('image', values.image[0]);
        formData.append('id', values.id);
        try {
          const resImage = await updateCategoryImage(formData).unwrap();
          setIsPreview(false);
          setResetPreview(true);
          if (resImage !== 'Successfully') {
            throw new Error(
              'Произошла ошибка при обновлении изображения категории',
            );
          }
        } catch (err) {
          dispatch(
            addNotification({
              message: 'Произошла ошибка при обновлении изображения категории',
              styles: 'ERROR',
            }),
          );
        }
      }

      if (isParantIdChanged && values.isChild && values.idParent > 0) {
        parentRes = await setCategoryRelationShip({
          categoryId: values.id,
          parentId: values.idParent,
        }).unwrap();
      }
      refetch();
      dispatch(
        addNotification({
          message: 'Категория обновлена',
          styles: 'SUCCESS',
        }),
      );
    } catch (error) {
      dispatch(
        addNotification({
          message: 'Произошла ошибка при обновлении категории',
          styles: 'ERROR',
        }),
      );
    }
  };

  const handleDelete = async () => {
    try {
      await deleteCategory({ id: category.id }).unwrap();
      refetch();
      setSelectedCategory(null);
      dispatch(
        addNotification({
          message: 'Категория удалена',
          styles: 'SUCCESS',
        }),
      );
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Произошла ошибка при удалении категории',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <div className="p-2 animate-fadein">
      <h3 className="boldText font-bold mb-6 text-center">
        Редактирование категории
      </h3>
      <Formik
        initialValues={initialValues}
        validationSchema={CategoryValidationSchema}
        onSubmit={(values) => onSubmit(values)}
        enableReinitialize
      >
        {({ values }) => (
          <Form className="flex flex-col gap-3">
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5">id Категории</h5>
              <p>{initialValues?.id}</p>
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Название категории</h5>
              <FormicTextField
                name="categoryNames"
                label="Название категории"
              />
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Подзаголовок</h5>
              <FormicTextField
                name="title"
                multiline={true}
                label="Подзаголовок (необязательно)"
              />
            </div>

            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Фото</h5>
              <div className="flex gap-x-2 justify-between">
                {initialValues?.image && (
                  <Box key={initialValues?.image} position="relative">
                    <img
                      src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${initialValues.image}`}
                      alt={`preview-${initialValues?.image}`}
                      className="rounded-lg w-[100px]"
                    />
                  </Box>
                )}

                <FormicInputImage
                  name="image"
                  multiple={false}
                  label={
                    initialValues.image
                      ? 'Заменить изображение'
                      : 'Добавить изображение'
                  }
                  description="Выберите одно изображение (не более 10Mb):"
                  handleResetPreview={handleResetPreview}
                  resetPreview={resetPreview}
                />
              </div>
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Порядковый номер</h5>
              <FormicNumberField name="serialNumber" min={0} />
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Скрытая категория</h5>
              <FormikCheckBoxField name="hidden" />
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Конечная категория</h5>
              <FormikCheckBoxField name="itsEnd" />
            </div>
            {values.itsEnd && templates && (
              <div className="flex gap-x-2 justify-start animate-fadeIn">
                <h5 className="w-2/5 shrink-0">Шаблон категории</h5>
                <FormikSelectField
                  label="Выберите шаблон категории"
                  name="template"
                  options={[
                    { value: 0, label: 'Выберите шаблон', disabled: true },
                    ...templates,
                  ]}
                />
              </div>
            )}

            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Подкатегория</h5>
              <FormikCheckBoxField name="isChild" />
            </div>
            {values.isChild && notFinalCategories && (
              <div className="flex gap-x-2 justify-start animate-fadeIn">
                <h5 className="w-2/5 shrink-0">Категории</h5>
                <FormikSelectField
                  label="Выберите родительскую категорию"
                  name="idParent"
                  options={[
                    {
                      value: 0,
                      label: 'Выберите родительскую категорию',
                      disabled: true,
                    },
                    ...parentCategoryOptions,
                  ]}
                />
              </div>
            )}

            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              gap={2}
            >
              <Button
                type="submit"
                variant="contained"
                className="bg-slate-600 self-center"
              >
                Сохранить
              </Button>
              <Button
                variant="contained"
                className="bg-red-600 self-center"
                onClick={handleDelete}
              >
                Удалить
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SelectedCategoryForm;
