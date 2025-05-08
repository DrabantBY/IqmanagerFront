import React, { useMemo, useState } from 'react';
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import { Button } from '@mui/material';
import {
  useCreateCategoryMutation,
  useGetAllCmsCategoriesQuery,
  useGetNotFinalsCategoryQuery,
  useGetTemplatesQuery,
  useSetCategoryRelationShipMutation,
  useSetCategoryTemplateMutation,
  useUpdateCategoryImageMutation,
} from '../../api/cmsCategoriesApi';
import { addNotification } from '../../../../../../../store/Notifications/notificationsSlice';
import FormicTextField from '../../../../Shared/Formic/FormicTextField';
import FormicInputImage from '../../../../Shared/Formic/FormicInputImage';
import FormikCheckBoxField from '../../../../Shared/Formic/FormikCheckboxField';
import FormikSelectField from '../../../../Shared/Formic/FormikSelectField';
import { LoaderSmall } from '../../../../../../UI/Loaders/LoaderSmall';
import { Category, NewCategoryI } from '../../model/types/Category';
import { useAppDispatch } from '../../../../../../../store/store';
import FormicNumberField from 'components/PAGES/CMS/Shared/Formic/FormicNumberField';

interface Props {
  setSelectedCategory: (arg: null | Category) => void;
}

interface initialValuesType {
  categoryNames: string;
  hidden: boolean;
  itsEnd: boolean;
  isChild: boolean;
  image: File | null;
  template: number | null;
  idParent: number;
  serialNumber: number;
  title: string | null;
}

const initialValues: initialValuesType = {
  categoryNames: '',
  hidden: false,
  itsEnd: false,
  isChild: false,
  image: null,
  template: null,
  idParent: 0,
  serialNumber: 0,
  title: '',
};

const CategoryValidationSchema = Yup.object().shape({
  categoryNames: Yup.string().required('Обязательное поле'),
  hidden: Yup.boolean(),
  itsEnd: Yup.boolean(),
  template: Yup.number().nullable(),
  serialNumber: Yup.number()
    .min(0, 'Не может быть отрицательным')
    .required('Обязательное поле'),
  title: Yup.string().nullable(),
});

const CreateCategory: React.FC<Props> = ({ setSelectedCategory }) => {
  const dispatch = useAppDispatch();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategoryImage] = useUpdateCategoryImageMutation();
  const [setCategoryTemplate] = useSetCategoryTemplateMutation();
  const [setCategoryRelationShip] = useSetCategoryRelationShipMutation();
  const { data: templates, isLoading: isLoadingTemplates } =
    useGetTemplatesQuery();
  const { data: notFinalCategories, refetch } = useGetNotFinalsCategoryQuery();

  const [isPreview, setIsPreview] = useState(false);
  const [resetPreview, setResetPreview] = useState(false);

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

  const onSubmit = async (
    values: initialValuesType,
    { resetForm }: { resetForm: () => void },
  ) => {
    const categoryValues: NewCategoryI = {
      categoryNames: values.categoryNames,
      hidden: values.hidden,
      itsEnd: values.itsEnd,
      idParent: 0,
      blurImage: null,
      id: 0,
      image: null,
      template: null,
      serialNumber: values.serialNumber,
      title: values.title ?? '',
    };

    try {
      const res = await createCategory(categoryValues).unwrap();
      if (res) {
        dispatch(
          addNotification({ message: 'Категория создана', styles: 'SUCCESS' }),
        );
      }

      if (values.itsEnd && typeof values.template === 'number') {
        await setCategoryTemplate({
          categoryId: res,
          templateId: values.template,
        }).unwrap();
      }

      if (values.isChild && values.idParent > 0) {
        await setCategoryRelationShip({
          categoryId: res,
          parentId: values.idParent,
        }).unwrap();
      }

      const formData = new FormData();
      if (values.image && res) {
        formData.append('image', values.image[0]);
        formData.append('id', String(res));
        try {
          const resImage = await updateCategoryImage(formData).unwrap();
          if (resImage !== 'Successfully') {
            throw new Error(
              'Произошла ошибка при обновлении изображения категории',
            );
          }
        } catch (error) {
          dispatch(
            addNotification({
              message: 'Ошибка при обновлении изображения',
              styles: 'ERROR',
            }),
          );
        }
      }

      refetch();
      resetForm();
      setIsPreview(false);
      setResetPreview(true);
      setSelectedCategory(null);
    } catch (error) {
      dispatch(
        addNotification({
          message: 'Ошибка при создании категории',
          styles: 'ERROR',
        }),
      );
    }
  };

  const handleResetPreview = (arg: boolean) => {
    setResetPreview(false);
    setIsPreview(arg);
  };

  if (isLoadingTemplates) return <LoaderSmall />;

  return (
    <>
      <h3 className="boldText font-bold mb-6 text-center">Создать категорию</h3>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={CategoryValidationSchema}
        onSubmit={onSubmit}
      >
        {({ values }) => (
          <Form className="flex flex-col gap-3">
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Название категории</h5>
              <FormicTextField
                name="categoryNames"
                label="Название категории"
              />
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Подзаголовок</h5>
              <FormicTextField name="title" multiline={true} label="Подзаголовок (необязательно)" />
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Фото</h5>
              <div className="flex gap-x-2 justify-between">
                <FormicInputImage
                  name="image"
                  multiple={false}
                  label={'Добавить изображение'}
                  description="Выберите одно изображение (не более 10Mb):"
                  handleResetPreview={handleResetPreview}
                  resetPreview={resetPreview}
                />
              </div>
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Скрытая категория</h5>
              <FormikCheckBoxField name="hidden" />
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Порядковый номер</h5>
              <FormicNumberField name="serialNumber" min={0} />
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

            <Button
              type="submit"
              variant="contained"
              className="bg-slate-600 self-center"
            >
              Сохранить
            </Button>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default CreateCategory;
