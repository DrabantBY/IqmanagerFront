import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import React from 'react';
import { Button } from '@mui/material';
import FormicTextField from '../../../../Shared/Formic/FormicTextField';
import {
  useCreateTemplateMutation,
  useGetTemplatesQuery,
} from '../../api/cmsCategoriesApi';
import { addNotification } from '../../../../../../../store/Notifications/notificationsSlice';
import { useAppDispatch } from '../../../../../../../store/store';
import { setOriginalNode } from 'typescript';

const TemplateValidationSchema = Yup.object().shape({
  categoryNames: Yup.string().required('Обязательное поле'),
  hidden: Yup.boolean(),
  itsEnd: Yup.boolean(),
  template: Yup.number(),
});

interface Props {
  setCreateTemplateMode: (boolean) => void;
}

const CreateTemplate = ({ setCreateTemplateMode }: Props) => {
  const dispatch = useAppDispatch();
  const [createTemplate] = useCreateTemplateMutation();
  const { refetch } = useGetTemplatesQuery();

  const initialValues = {
    categoryNames: '',
    id: 0,
    hidden: true,
    itsEnd: true,
    blurImage: 'nonoon',
    serialNumber: 0,
  };

  const onSubmit = async (values: typeof initialValues) => {
    try {
      const res = await createTemplate(values).unwrap();
      if (res === 'Successfully') {
        refetch();
        setCreateTemplateMode(false);
        dispatch(
          addNotification({ message: 'Шаблон создан', styles: 'SUCCESS' }),
        );
      }
    } catch (error) {
      dispatch(
        addNotification({
          message: 'Ошибка при создании шаблона',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <>
      <h3 className="boldText font-bold mb-6 text-center">Создать шаблон</h3>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={TemplateValidationSchema}
        onSubmit={onSubmit}
      >
        {() => (
          <Form className="flex flex-col gap-3">
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5">id Шаблона</h5>
              <p>{initialValues?.id}</p>
            </div>
            <div className="flex gap-x-2 justify-start">
              <h5 className="w-2/5 shrink-0">Название шаблона</h5>
              <FormicTextField name="categoryNames" label="Название шаблона" />
            </div>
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

export default CreateTemplate;
