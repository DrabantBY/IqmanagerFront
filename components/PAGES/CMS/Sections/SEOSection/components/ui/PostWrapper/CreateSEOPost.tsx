import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { useCreateSeoPostMutation } from '../../api/SEOTableApi';
import { setSEOFormStatus } from '../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import FormicTextField from '../../../../../Shared/Formic/FormicTextField';
import { useAppDispatch } from '../../../../../../../../store/store';

const initialValues = {
  postId: '',
  description: '',
};

const validationSchema = Yup.object({
  postId: Yup.number()
    .required('ID поста обязательно')
    .positive('ID поста должно быть положительным числом')
    .integer('ID поста должно быть целым числом'),
  description: Yup.string().required('Описание обязательно'),
});

function CreateSEOPost({ handleDialogClose }) {
  const dispatch = useAppDispatch();
  const [addSeoPost] = useCreateSeoPostMutation();

  const handleSubmitForm = async (values, { resetForm }) => {
    try {
      const { postId, description } = values;
      await addSeoPost({ id: postId, description }).unwrap();
      dispatch(setSEOFormStatus(null));
      handleDialogClose();
      dispatch(
        addNotification({
          message: 'SEO-пост успешно добавлен',
          styles: 'SUCCESS',
        }),
      );
      resetForm();
    } catch (err) {
      if (err.data === 'Successfully') {
        dispatch(setSEOFormStatus(null));
        handleDialogClose();
        dispatch(
          addNotification({
            message: 'SEO-пост успешно добавлен',
            styles: 'SUCCESS',
          }),
        );
        resetForm();
      } else {
        dispatch(
          addNotification({
            message: 'Ошибка добавления SEO-поста',
            styles: 'ERROR',
          }),
        );
      }
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmitForm}
    >
      {({ handleSubmit }) => (
        <Form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Grid container spacing={2}>
            <Grid size={12}>
              <FormicTextField name="postId" label="ID поста" />
            </Grid>

            <Grid size={12}>
              <FormicTextField name="description" label="Описание" />
            </Grid>

            <Grid size={12}>
              <Button
                type="submit"
                variant="contained"
                className="bg-slate-600"
              >
                Сохранить
              </Button>
            </Grid>
          </Grid>
        </Form>
      )}
    </Formik>
  );
}

export default CreateSEOPost;
