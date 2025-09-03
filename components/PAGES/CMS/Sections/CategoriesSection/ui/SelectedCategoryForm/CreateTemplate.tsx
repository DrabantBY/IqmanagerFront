import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import React from 'react';
import { Button } from '@mui/material';
import FormicTextField from '../../../../Shared/Formic/FormicTextField';
import {
  useCreateTemplateMutation,
  useGetTemplatesQuery,
} from '../../api/cmsCategoriesApi';

import { useShowAlert } from '@common/hooks';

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
  const showAlert = useShowAlert();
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
        showAlert({ message: 'Шаблон создан', type: 'SUCCESS', delay: 8000 });
      }
    } catch (error) {
      showAlert({
        message: 'Ошибка при создании шаблона',
        type: 'ERROR',
        delay: 8000,
      });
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
